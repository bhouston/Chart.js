# VerifyScript contracts

The JSDoc comments of the functions below `src` contain contracts: `@requires` states what a
function needs, and `@ensures` states what it guarantees. VerifyScript proves them for all inputs.

```sh
pnpm verify
```

Expected result: `187 verified, 0 diagnostics`. The check takes several minutes.

`verifyscript.tsconfig.json` lists the files that have contracts. Most of them hold calculations
that the scales, controllers, elements and plugins call. A `@requires` that is narrower than the
documentation names a known limit of the function.
