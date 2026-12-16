import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import genDiff from '../index.js';

const getFixturePath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);

describe('genDiff', () => {
  it('should compare two nested JSON files', () => {
    const filepath1 = getFixturePath('file1.json');
    const filepath2 = getFixturePath('file2.json');
    const expected = fs.readFileSync(getFixturePath('expected-stylish.txt'), 'utf-8').trim();
    const result = genDiff(filepath1, filepath2);
    expect(result).toBe(expected);
  });

  it('should compare two nested YAML files', () => {
    const filepath1 = getFixturePath('file1.yml');
    const filepath2 = getFixturePath('file2.yml');
    const expected = fs.readFileSync(getFixturePath('expected-stylish.txt'), 'utf-8').trim();
    const result = genDiff(filepath1, filepath2);
    expect(result).toBe(expected);
  });
});
