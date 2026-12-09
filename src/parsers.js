import fs from 'node:fs';
import path from 'node:path';

// Читает файл как строку
const readFile = (filepath) => {
  const absolutePath = path.resolve(process.cwd(), filepath);
  return fs.readFileSync(absolutePath, 'utf-8');
};

// Парсит содержимое в зависимости от расширения
const parse = (content, filepath) => {
  const extension = path.extname(filepath);
  if (extension === '.json') {
    return JSON.parse(content);
  }
  throw new Error(`Unsupported file format: ${extension}`);
};

// Читает и парсит
const getFileData = (filepath) => {
  const content = readFile(filepath);
  return parse(content, filepath);
};

export default getFileData;
