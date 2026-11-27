class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let count = 0;
        let tempCount = 0;
        for (let i=0; i<nums.length; i++) {
            if (nums[i] === 1) {
                tempCount += 1;
            } else {
                if (tempCount > count) {
                    count = tempCount;
                }
                tempCount = 0;
            }
        }

        if (tempCount > count) {
            count = tempCount;
        }


        return count;
    }
}
