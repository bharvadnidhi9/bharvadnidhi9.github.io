import fs from 'fs';
import path from 'path';

const FILE_PATH = path.resolve('src/data/site.json');

export async function getSiteData() {
  const res = await fs.promises.readFile(FILE_PATH, 'utf-8');
  return JSON.parse(res);
}