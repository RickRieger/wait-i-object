# Wait, I Object!

[![Tests](https://github.com/RickRieger/wait-i-object/actions/workflows/tests.yml/badge.svg)](https://github.com/RickRieger/wait-i-object/actions/workflows/tests.yml)

**No live site.** This is a Node script that builds a few objects and prints them, not a web page. The badge above shows the latest test run on GitHub Actions; click it to see the results.

I did this exercise at the **Code Immersives** bootcamp in New York City on **March 9, 2021**. It was forked from the instructor's repo. The instructions are the comments in [`main.js`](main.js), and my code sits under each one. The instructor's repo had no README, so this whole file is new.

## What it practices

**Objects**: values stored under names (keys), instead of by position like an array. The exercise covers the three ways to put properties on an object:

| Part | How | Example |
| --- | --- | --- |
| 1 | Change or add properties **after** the object exists, with dot notation | `myCodeImmersivesObj.term = 1;` |
| 1 | ...or with **bracket notation**, needed when the key has spaces | `myCodeImmersivesObj['I am exactly this cool'] = 'soooooo cool';` |
| 2 | Start from an **empty** object `{}` and build it up one statement at a time | `myDescriptiveObject.address = [];` then `.push(...)` |
| 3 | Fill the object **in-line**, inside the braces | `{ string: 'I do declare', boolean: false, number: 3, ... }` |

Part 1 also uses a property's current value to compute its new one, like `term = term + 1` and `cumulativeScore = cumulativeScore + currentScore`.

## Run it

```bash
node main.js       # prints the three objects
npm ci
npm run test:ci    # runs the tests once (expected: Tests: 9 passed, 9 total)
```

Output of `node main.js` (first object):

```js
{
  wait: 'I object',
  isAnExcellentObject: true,
  term: 2,
  currentScore: 3,
  cumulativeScore: 53,
  'I am exactly this cool': 'soooooo cool'
}
```

## How it's checked

The assignment had no tests, so I added [`main.test.js`](main.test.js). `main.js` only builds objects and prints them, so the test runs it in a sandbox and looks at the objects directly. It checks:

- the exact Part 1 object, including that `isAnExcellentObject` is a real boolean
- that lines 1–3 are unchanged, as the instructions say
- that Part 2 starts empty and that `fullName` is built from the name properties
- the value types in Part 3
- the stretch goal

**GitHub Actions** ([`.github/workflows/tests.yml`](.github/workflows/tests.yml)) runs the tests on Node 20 on every push and pull request. On my original 2021 code, 3 of the 9 tests fail. Those are the first two fixes below.

## Cleanup log

### 2026-11-30

**1. `isAnExcellentObject` was the string `'true'`, not the boolean `true`**

*Why:* the step says to set it to `true`, but I wrote it in quotes. That makes it a 5-character string. It prints almost the same, but it behaves differently: `typeof` says `'string'`, and `'true' === true` is `false`. Even the string `'false'` counts as truthy in an `if`.

```js
myCodeImmersivesObj.isAnExcellentObject = 'true'   // before: a string
myCodeImmersivesObj.isAnExcellentObject = true;    // after: a boolean
```

**2. Did the stretch goal**

*Why:* I'd skipped it. It asks for at least one key that **can't** be a variable name (one with a space, a dash, or a leading digit), set inside the braces. Keys like that must be quoted, and you read them with bracket notation: `myRandomObject['has spaces']`.

Before:

```js
const myRandomObject = {
  string: 'I do declare',
  boolean: false,
  number:3,
  arrayOfNums: [1,2,3,4,5]
};
```

After:

```js
const myRandomObject = {
  string: 'I do declare',
  boolean: false,
  number: 3,
  arrayOfNums: [1, 2, 3, 4, 5],
  // stretch goal: keys that can't be variable names need quotes
  'has spaces': true,
  'dash-separated': 'yes',
  '1stPlace': 'gold'
};
```

**3. Replaced personal details with a placeholder**

*Why:* Part 2 asks for an object that describes yourself. I had put in a real street address, in a public repo. It's now a made-up one (`'123 Example Street', 'Anytown', 'VA 00000'`). I also rewrote this repo's history so the real address no longer appears in the old commits. Only that one line changed; the code and dates are the same.

**4. Tidied the formatting**

*Why:* to make it easier to read. Each statement now sits right under the comment that describes it (some had a blank line in between, some didn't), every statement ends with a semicolon, and spacing is consistent. The instructor's comments are unchanged. The printed output was byte-for-byte identical before and after this step.

```js
// before
// Now add 1 to the value of your object's `term` property and put that new value back in your object's `term`.

myCodeImmersivesObj.term = myCodeImmersivesObj.term +1
// Now add a new property called `currentScore` and set it to 3.

// after
// Now add 1 to the value of your object's `term` property and put that new value back in your object's `term`.
myCodeImmersivesObj.term = myCodeImmersivesObj.term + 1;

// Now add a new property called `currentScore` and set it to 3.
```

**5. Added tests, GitHub Actions and this README**

*Why:* so the work is checked automatically and explained. This adds `package.json` (Jest 29 with a one-shot `test:ci` script), `main.test.js`, `.gitignore`, the workflow behind the badge, and this file.
