import { describe, expect, it } from "vitest";
import { merge } from "../src/merge";

describe("merge", () => {
  it("merges three sorted collections into ascending order", () => {
    const collection1 = [1, 4, 7];
    const collection2 = [8, 5, 2];
    const collection3 = [0, 3, 6, 9];

    const result = merge(collection1, collection2, collection3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("handles duplicate values", () => {
    const collection1 = [1, 3, 3, 7];
    const collection2 = [8, 3, 3, 0];
    const collection3 = [2, 3, 9];

    const result = merge(collection1, collection2, collection3);

    expect(result).toEqual([0, 1, 2, 3, 3, 3, 3, 3, 7, 8, 9]);
  });

  it("handles empty arrays", () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([1, 2], [], [])).toEqual([1, 2]);
    expect(merge([], [3, 2, 1], [])).toEqual([1, 2, 3]);
    expect(merge([], [], [4, 5])).toEqual([4, 5]);
  });

  it("handles negative numbers", () => {
    const collection1 = [-10, -3, 1];
    const collection2 = [2, 0, -5, -12];
    const collection3 = [-8, -4, 6];

    const result = merge(collection1, collection2, collection3);

    expect(result).toEqual([-12, -10, -8, -5, -4, -3, 0, 1, 2, 6]);
  });
});
