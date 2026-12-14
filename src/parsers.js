import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';

const readFile = (filepath) => {
  const absolutePath = path.resolve(process.cwd(), filepath);
  return fs.readFileSync(absolutePath, 'utf-8');
};

const parse = (content, filepath) => {
  const extension = path.extname(filepath);
  if (extension === '.json') {
    return JSON.parse(content);
  }
  if (extension === '.yml' || extension === '.yaml') {
    return yaml.load(content);
  }
  throw new Error(`Unsupported file format: ${extension}`);
};

const getFileData = (filepath) => {
  const content = readFile(filepath);
  return parse(content, filepath);
};

export default getFileData;
