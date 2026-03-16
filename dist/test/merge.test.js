"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const merge_1 = require("../src/merge");
describe("merge function", () => {
    test("merge basic arrays", () => {
        expect((0, merge_1.merge)([1, 3, 5], [2, 4, 6], [9, 8, 7]))
            .toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });
    test("merge empty arrays", () => {
        expect((0, merge_1.merge)([], [], [])).toEqual([]);
    });
    test("merge with duplicates", () => {
        expect((0, merge_1.merge)([1, 2, 2], [2, 3], [5, 4]))
            .toEqual([1, 2, 2, 2, 3, 4, 5]);
    });
    test("one collection is empty", () => {
        expect((0, merge_1.merge)([], [1, 2], [5, 4, 3]))
            .toEqual([1, 2, 3, 4, 5]);
    });
});
