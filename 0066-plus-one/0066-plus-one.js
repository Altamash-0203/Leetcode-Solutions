var plusOne = function(digits) {
    let num = BigInt(digits.join(""));
    num++;

    let arr = num.toString().split("").map(Number);

    return arr;
};