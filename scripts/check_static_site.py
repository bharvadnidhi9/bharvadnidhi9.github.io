#!/usr/bin/env python3
"""Dependency-free validation for the published static portfolio."""

from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
CSS = SITE / "assets" / "css" / "style.css"
JS = SITE / "assets" / "js" / "main.js"

OBSOLETE_ROOT_ITEMS = (
    "astro.config.mjs",
    "package.json",
    "package-lock.json",
    "playwright.config.ts",
    "tsconfig.json",
    "src",
    "public",
    "tests",
    "test-results",
    "scripts/check-integrity.mjs",
)

FORBIDDEN_WORKFLOW_TEXT = ("npm ci", "npm run", "npx ", "astro", "playwright")


class Audit(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title_parts: list[str] = []
        self.in_title = False
        self.footer_count = 0
        self.stylesheet_count = 0
        self.script_count = 0
        self.references: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        values = {key.lower(): (value or "").strip() for key, value in attrs}

        if tag == "title":
            self.in_title = True
        elif tag == "footer":
            # Attributes such as class and aria-label are valid.
            self.footer_count += 1

        href = values.get("href", "")
        src = values.get("src", "")

        if tag == "link" and href:
            self.references.append((tag, href))
            if "stylesheet" in values.get("rel", "").lower().split():
                self.stylesheet_count += 1

        if tag == "a" and href:
            self.references.append((tag, href))

        if tag in {"script", "img", "source", "video", "audio", "iframe"} and src:
            self.references.append((tag, src))
            if tag == "script":
                self.script_count += 1

        poster = values.get("poster", "")
        if poster:
            self.references.append(("poster", poster))

        srcset = values.get("srcset", "")
        if srcset:
            for item in srcset.split(","):
                candidate = item.strip().split()
                if candidate:
                    self.references.append(("srcset", candidate[0]))

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "title":
            self.in_title = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)


def report(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)


def resolve_local(page: Path, value: str) -> Path | None:
    parsed = urlsplit(value)
    if parsed.scheme or parsed.netloc:
        return None

    path_text = unquote(parsed.path).strip()
    if not path_text:
        # In-page fragments and query-only links do not reference another file.
        return None

    candidate = SITE / path_text.lstrip("/") if path_text.startswith("/") else page.parent / path_text
    candidate = candidate.resolve()

    try:
        candidate.relative_to(SITE.resolve())
    except ValueError as exc:
        raise ValueError("path escapes site/") from exc

    if candidate.is_dir() or path_text.endswith("/"):
        candidate = candidate / "index.html"
    elif not candidate.exists() and not candidate.suffix:
        index_candidate = candidate / "index.html"
        html_candidate = candidate.with_suffix(".html")
        if index_candidate.is_file():
            candidate = index_candidate
        elif html_candidate.is_file():
            candidate = html_candidate

    return candidate


def main() -> int:
    errors = 0

    if not SITE.is_dir():
        report("missing published directory site/")
        return 1

    if not (SITE / "index.html").is_file():
        report("missing site/index.html")
        errors += 1

    for required in (CSS, JS):
        if not required.is_file():
            report(f"missing required shared asset: {required.relative_to(ROOT)}")
            errors += 1

    # Keep the active branch unambiguously static. The old framework is archived separately.
    for item in OBSOLETE_ROOT_ITEMS:
        if (ROOT / item).exists():
            report(f"obsolete framework/build file or directory exists: {item}")
            errors += 1

    workflows = ROOT / ".github" / "workflows"
    ci = workflows / "ci.yml"
    deploy = workflows / "deploy.yml"
    for required in (ci, deploy):
        if not required.is_file():
            report(f"missing required workflow: {required.relative_to(ROOT)}")
            errors += 1

    for workflow in workflows.glob("*.yml") if workflows.is_dir() else ():
        source = workflow.read_text(encoding="utf-8").lower()
        for forbidden in FORBIDDEN_WORKFLOW_TEXT:
            if forbidden in source:
                report(f"{workflow.relative_to(ROOT)} contains obsolete build reference: {forbidden}")
                errors += 1

    if ci.is_file():
        source = ci.read_text(encoding="utf-8")
        if "python3 scripts/check_static_site.py" not in source:
            report("CI workflow must run the static-site validator")
            errors += 1
        if "node --check site/assets/js/main.js" not in source:
            report("CI workflow must check JavaScript syntax")
            errors += 1

    if deploy.is_file():
        source = deploy.read_text(encoding="utf-8")
        if "python3 scripts/check_static_site.py" not in source:
            report("deployment workflow must run the static-site validator")
            errors += 1
        if "node --check site/assets/js/main.js" not in source:
            report("deployment workflow must check JavaScript syntax")
            errors += 1
        if re.search(r"(?m)^\s*path:\s*site/?\s*$", source) is None:
            report("deployment workflow must upload the site/ directory")
            errors += 1

    pages = sorted(path for path in SITE.rglob("*.html") if path.is_file())
    if not pages:
        report("no HTML pages found in site/")
        errors += 1

    for page in pages:
        relative = page.relative_to(ROOT)
        try:
            source = page.read_text(encoding="utf-8")
        except (OSError, UnicodeError) as exc:
            report(f"cannot read {relative}: {exc}")
            errors += 1
            continue

        audit = Audit()
        try:
            audit.feed(source)
            audit.close()
        except Exception as exc:
            report(f"cannot parse {relative}: {exc}")
            errors += 1
            continue

        if not "".join(audit.title_parts).strip():
            report(f"missing or empty <title> in {relative}")
            errors += 1
        if audit.footer_count == 0:
            report(f"missing <footer> element in {relative}")
            errors += 1
        if audit.stylesheet_count == 0:
            report(f"missing linked stylesheet in {relative}")
            errors += 1
        if audit.script_count == 0:
            report(f"missing linked JavaScript file in {relative}")
            errors += 1

        for tag, value in audit.references:
            try:
                target = resolve_local(page, value)
            except ValueError as exc:
                report(f"invalid local {tag} reference in {relative}: {value} ({exc})")
                errors += 1
                continue

            if target is not None and not target.is_file():
                report(f"broken local {tag} reference in {relative}: {value}")
                errors += 1

    if errors:
        print(f"Static-site validation FAILED ({errors} error(s)).", file=sys.stderr)
        return 1

    print(
        f"Static-site validation passed: {len(pages)} HTML pages, "
        "footer/title checks, local links/assets, workflows, and architecture."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
