


for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        console.log("Found 5 - breaking the loop!");
        break;
    }
    console.log(`Current number: ${i}`);
}
console.log("Loop ended due to break\n");


for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {  
        continue;
    }
    console.log(`Odd number: ${i}`);
}
console.log("Loop completed, skipping even numbers\n");


let count = 0;
while (true) {
    count++;
    if (count > 10) {
        console.log("Count exceeded 10 - breaking");
        break;
    }
    if (count % 3 === 0) {
        console.log(`Skipping multiple of 3: ${count}`);
        continue;
    }
    console.log(`Current count: ${count}`);
}
console.log("While loop ended\n");


let num = 21;
while (true) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;  
        }
    }
    
    if (isPrime) {
        console.log(`Found prime number: ${num}`);
        break;  
    } else {
        num++;
        continue;  
    }
}       