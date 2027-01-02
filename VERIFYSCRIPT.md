# VerifyScript contracts

The JSDoc comments of the functions below `src` contain contracts: `@requires` states what a
function needs, and `@ensures` states what it guarantees. The check uses the stated preconditions.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm verify
```

The study tracks 187 contract proofs. Both the regular and modular checks exhausted the call stack before producing a report with the configured 4 GiB heap.

`verifyscript.tsconfig.json` lists the files that have contracts. Most of them hold calculations
that the scales, controllers, elements and plugins call. A `@requires` that is narrower than the
documentation names a known limit of the function.
