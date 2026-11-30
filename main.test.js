// Tests added during the 2026 cleanup (the assignment had no tests).
// main.js only builds objects and prints them, so the tests run it in a
// sandbox (with its top-level `const`s turned into `var`s) and inspect the objects.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const source = fs.readFileSync(path.join(__dirname, 'main.js'), 'utf8');
const sandbox = { console: { log() {} } };
vm.createContext(sandbox);
vm.runInContext(source.replace(/^const /gm, 'var '), sandbox);

// Objects made inside the sandbox have a different Object.prototype,
// so copy them into plain objects before comparing with toEqual.
const plain = (value) => JSON.parse(JSON.stringify(value));

describe('Part 1: changing and adding properties', () => {
  const obj = sandbox.myCodeImmersivesObj;

  it('builds exactly the expected object', () => {
    expect(plain(obj)).toEqual({
      wait: 'I object',
      isAnExcellentObject: true,
      term: 2,
      currentScore: 3,
      cumulativeScore: 53,
      'I am exactly this cool': 'soooooo cool',
    });
  });

  it('sets isAnExcellentObject to the boolean true, not the string "true"', () => {
    expect(obj.isAnExcellentObject).toBe(true);
  });

  it('does not change lines 1-3 (the object starts as { wait: ... })', () => {
    expect(source).toMatch(/^const myCodeImmersivesObj = \{\r?\n {2}wait: 'I do not object'\r?\n\};/);
  });
});

describe('Part 2: an object describing me, built one statement at a time', () => {
  const me = sandbox.myDescriptiveObject;

  it('starts as an empty object', () => {
    expect(source).toMatch(/const myDescriptiveObject = \{\s*\};/);
  });

  it('has string names and a fullName made from them', () => {
    expect(typeof me.firstName).toBe('string');
    expect(typeof me.lastName).toBe('string');
    expect(me.fullName).toBe(`${me.firstName} ${me.lastName}`);
  });

  it('has a number age', () => {
    expect(typeof me.age).toBe('number');
  });

  it('has an address array of three strings', () => {
    expect(Array.isArray(me.address)).toBe(true);
    expect(me.address).toHaveLength(3);
    me.address.forEach((line) => expect(typeof line).toBe('string'));
  });
});

describe('Part 3: an object filled in-line', () => {
  const values = Object.values(sandbox.myRandomObject);

  it('has a string, a boolean, a number, and an array of numbers', () => {
    expect(values.some((v) => typeof v === 'string')).toBe(true);
    expect(values.some((v) => typeof v === 'boolean')).toBe(true);
    expect(values.some((v) => typeof v === 'number')).toBe(true);
    expect(values.some((v) => Array.isArray(v) && v.length > 0 && v.every((n) => typeof n === 'number'))).toBe(true);
  });

  it('stretch goal: has a key that could not be a variable name', () => {
    const keys = Object.keys(sandbox.myRandomObject);
    expect(keys.some((key) => !/^[A-Za-z_$][\w$]*$/.test(key))).toBe(true);
  });
});
