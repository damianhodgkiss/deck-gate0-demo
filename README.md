# deck-gate0-demo

A throwaway fixture repo for Deck slice-10 Gate 0. It exists to give a coding
crew member one small, real bug to fix and deliver as a pull request.

## The bug

`src/csv.js` builds CSV rows but does not quote fields that contain a comma,
a double-quote, or a newline. Per RFC 4180 those fields must be wrapped in
double-quotes with embedded quotes doubled. `test/csv.test.js` pins the
correct behaviour and currently fails.

## Run the tests

```
node --test
```

No dependencies — plain Node's built-in test runner.
