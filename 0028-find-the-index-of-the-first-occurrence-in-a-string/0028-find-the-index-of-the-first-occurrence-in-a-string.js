/**
 * @param {string} haystack
 * @param {string} needle
 * @return {number}
 */
var strStr = function(haystack, needle) {
    let char = {};

    if (haystack === needle) return 0;

    for (let i = 0; i <= haystack.length - needle.length; i++) {
        let ch = "";

        for (let j = i; j < i + needle.length; j++) {
            ch += haystack[j];
        }

        if (ch === needle) {
            return i;
        }
    }

    return -1;
};