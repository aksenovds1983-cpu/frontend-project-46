#!/usr/bin/env node

import { parseArgs } from 'node:util';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pkg = require('../package.json');

const options = {
  help: {
    type: 'boolean',
    short: 'h',
  },
  version: {
    type: 'boolean',
    short: 'V',
  },
  format: {
    type: 'string',
    short: 'f',
    default: 'stylish',
  },
};

const { values, positionals } = parseArgs({ options, allowPositionals: true });

if (values.help) {
  console.log(`
Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format
  -h, --help           display help for command
  `);
  process.exit(0);
}

if (values.version) {
  console.log(pkg.version);
  process.exit(0);
}

if (positionals.length !== 2) {
  console.error('Ошибка: необходимо указать два файла для сравнения.');
  console.error('Использование: gendiff [options] <filepath1> <filepath2>');
  process.exit(1);
}

const [filepath1, filepath2] = positionals;
const { format } = values;

// Пока просто выводим то, что получили
console.log('Filepath 1:', filepath1);
console.log('Filepath 2:', filepath2);
console.log('Format:', format);