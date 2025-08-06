function countNegatives(numbers) {
    
    if (!Array.isArray(numbers)) {
        return 0; 
    }

    let count = 0;
    for (const num of numbers) {

        if (typeof num === 'number' && num < 0) {
            count++;
        }
    }
    return count;
}

console.log(countNegatives([1, -2, 3, -4, 5]));    // 2
console.log(countNegatives([-1, -2, -3]));         // 3
console.log(countNegatives([0, 1, 2]));            // 0
console.log(countNegatives([]));                   // 0
console.log(countNegatives([1, "a", -3]));         // 1
console.log(countNegatives("not an array"));       // 0