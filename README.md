# merge-arrays-ts

TypeScript implementation of:

```text
merge(collection1: number[], collection2: number[], collection3: number[]): number[]
```

Returns one array sorted ascending, with constraints:

- `collection1` is already sorted ascending (min -> max)
- `collection2` is already sorted descending (max -> min)
- `collection3` is already sorted ascending (min -> max)
- **No `sort` function is used**

## Approach

The implementation uses only merge logic:

1. Merge `collection1` and `collection3` (both ascending).
2. Merge that result with `collection2` by reading `collection2` from the end (which gives ascending order).

Time complexity: `O(n1 + n2 + n3)`  
Space complexity: `O(n1 + n2 + n3)`

## Project structure

- `src/merge.ts` – merge implementation
- `src/index.ts` – small runner/demo
- `test/merge.test.ts` – unit tests (Vitest)
- `.gitignore` – excludes `node_modules/` and build output

## Requirements

- Node.js 16+  
- npm

## Setup

### 1) Install dependencies

```powershell
npm install
```

### 2) Run unit tests

```powershell
npm test
```

### 3) Build and run demo

```powershell
npm run build
npm start
```

## Notes

- Inputs are expected to satisfy the sorting preconditions.
- If preconditions are violated, output order is not guaranteed.
- Push the project root (`merge-arrays-ts`) to Git; do not push `node_modules/` or build output.