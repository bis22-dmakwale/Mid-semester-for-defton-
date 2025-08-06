
function calculateBMI() {
    console.log("=== BMI Calculator ===");
    
    
    let weight;
    while (true) {
        weight = parseFloat(("Enter your weight in kilograms (kg):"));
        if (!isNaN(weight) && weight > 0) break;
        console.log("Invalid weight! Please enter a positive number.");
    }
    
    
    let height;
    while (true) {
        height = parseFloat(("Enter your height in meters (m):"));
        if (!isNaN(height) && height > 0) break;
        console.log("Invalid height! Please enter a positive number.");
    }
    
    const bmi = weight / (height * height);
    console.log(`Weight: ${weight} kg`);
    console.log(`Height: ${height} m`);
    console.log(`BMI: ${bmi.toFixed(2)}`);
    

    let category;
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal weight";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }
    
    
    console.log(`Category: ${category}`);
    console.log("\nBMI Categories:");
    console.log("Underweight: BMI < 18.5");
    console.log("Normal weight: 18.5 ≤ BMI < 25");
    console.log("Overweight: 25 ≤ BMI < 30");
    console.log("Obese: BMI ≥ 30");
    
    return bmi;
}

const finalBMI = calculateBMI();
console.log("\nCalculation complete. Your final BMI is:", finalBMI.toFixed(2));