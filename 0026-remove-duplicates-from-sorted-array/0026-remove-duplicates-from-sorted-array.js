var removeDuplicates = function(nums) {
    let bag = new Set(nums);
    let arr = [...bag];

    for (let i = 0; i < arr.length; i++) {
        nums[i] = arr[i];
    }

    return arr.length;
};