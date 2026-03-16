import { merge } from "../src/merge";

describe("merge function", () => {
    test("merge basic arrays", () => {
    expect(merge([1, 3, 5], [2, 4, 6], [9, 8, 7]))
        .toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    test("merge empty arrays", () => {
        expect(merge([], [], [])).toEqual([]);
    });

    test("merge with duplicates", () => {
        expect(merge([1, 2, 2], [2, 3], [5, 4]))
            .toEqual([1, 2, 2, 2, 3, 4, 5]);
    });

    test("one collection is empty", () => {
        expect(merge([], [1, 2], [5, 4, 3]))
            .toEqual([1, 2, 3, 4, 5]);
    });
});