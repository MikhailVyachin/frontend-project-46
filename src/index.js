import path from 'path';
import fs from 'fs';
import parse from './parsers.js';
import buildDiff from './makeDiff.js';       
import format from './formatters/index.js';

const getFormat = (filepath) => path.extname(filepath).slice(1);

const genDiff = (obj1, obj2) => {
  const keys = [...new Set([...Object.keys(obj1), ...Object.keys(obj2)])].sort();

  const diff = keys.map((key) => {
    if (!Object.hasOwn(obj2, key)) {
      return `  - ${key}: ${obj1[key]}`;
    }
    if (!Object.hasOwn(obj1, key)) {
      return `  + ${key}: ${obj2[key]}`;
    }
    if (obj1[key] !== obj2[key]) {
      return `  - ${key}: ${obj1[key]}\n  + ${key}: ${obj2[key]}`;
    }
    return `    ${key}: ${obj1[key]}`;
  });

  return `{\n${diff.join('\n')}\n}`;
};

export default (filepath1, filepath2, formatName = 'stylish') => {
  const content1 = fs.readFileSync(filepath1, 'utf-8');
  const content2 = fs.readFileSync(filepath2, 'utf-8');

  const data1 = parse(content1, getFormat(filepath1));
  const data2 = parse(content2, getFormat(filepath2));

  const diff = buildDiff(data1, data2); 
  return format(diff, formatName);
};