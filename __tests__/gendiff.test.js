import { test, expect} from 'vitest';
import gendiff from '../src/index.js';
import path from 'path';
import fs from 'fs';

const getFixturesPath = (filename) => path.join(import.meta.dirname, '..', '__fixtures__', filename);
const result = fs.readFileSync(getFixturesPath('result.txt'), 'utf-8');

test('gendiff', () => {
  expect(
    gendiff(getFixturesPath('file1.json'), getFixturesPath('file2.json'))
  ).toBe(result);
})

test('gendiff yaml', () => {
  expect(
    gendiff(getFixturesPath('file1.yml'), getFixturesPath('file2.yml'))
  ).toBe(result);
})

test('gendiff json format', () => {
  const result = gendiff(
    getFixturesPath('file1.json'),
    getFixturesPath('file2.json'),
    'json'
  );
  expect(() => JSON.parse(result)).not.toThrow();
})

test('gendiff plain', () => {
  const result = gendiff(
    getFixturesPath('file1.json'),
    getFixturesPath('file2.json'),
    'plain'
  );
  expect(result).toContain("Property 'common.follow' was added with value: false");
  expect(result).toContain("Property 'common.setting2' was removed");
  expect(result).toContain("Property 'group2' was removed");
});