function calculateAverage(numbers) {
    
    if (!Array.isArray(numbers)) {
        throw new Error('Input must be an array');
    }

    
    if (numbers.length === 0) {
        return 0;
    }

    let sum = 0;
    let validNumbersCount = 0;

    for (const num of numbers) {
        
        if (typeof num === 'number' && !isNaN(num)) {
            sum += num;
            validNumbersCount++;
        }
    }

    
    return validNumbersCount > 0 ? sum / validNumbersCount : 0;
}


try {
    console.log(calculateAverage([1, 2, 3, 4, 5])); 
    console.log(calculateAverage([10, 20, 30]));    
    console.log(calculateAverage([]));             
    console.log(calculateAverage([1, 'a', 3]));    
    console.log(calculateAverage('not an array')); 
} catch (error) {
    console.error(error.message);
}