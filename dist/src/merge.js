"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.merge = merge;
function merge(collection_1, collection_2, collection_3) {
    function mergeTwoAscending(a, b) {
        const result = [];
        let i = 0;
        let j = 0;
        while (i < a.length && j < b.length) {
            if (a[i] <= b[j]) {
                result.push(a[i]);
                i++;
            }
            else {
                result.push(b[j]);
                j++;
            }
        }
        while (i < a.length) {
            result.push(a[i]);
            i++;
        }
        while (j < b.length) {
            result.push(b[j]);
            j++;
        }
        return result;
    }
    function reverseDescendingToAscending(arr) {
        const result = [];
        for (let i = arr.length - 1; i >= 0; i--) {
            result.push(arr[i]);
        }
        return result;
    }
    const merged12 = mergeTwoAscending(collection_1, collection_2);
    const asc3 = reverseDescendingToAscending(collection_3);
    return mergeTwoAscending(merged12, asc3);
}
