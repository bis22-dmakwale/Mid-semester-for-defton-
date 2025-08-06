function calculateDiscount(price, customerType, isHoliday) {
    
    if (typeof price !== 'number' || price < 0) {
        return "Invalid price";
    }

    
    if (price < 5000) {
        return price;
    }

    let discountRate = 0;

    
    switch (customerType.toLowerCase()) {
        case 'regular':
            discountRate = 0.05;
            break;
        case 'member':
            discountRate = 0.10;
            break;
        case 'vip':
            discountRate = 0.20;
            break;
        default:
            
            return price;
    }

    
    if (isHoliday && customerType.toLowerCase() === 'vip') {
        discountRate += 0.05;
    }

    
    const discountAmount = price * discountRate;
    const finalPrice = price - discountAmount;

    return {
        originalPrice: price,
        customerType: customerType,
        isHoliday: isHoliday,
        discountRate: discountRate * 100 + '%',
        discountAmount: discountAmount,
        finalPrice: finalPrice
    };
}


console.log(calculateDiscount(3000, 'regular', false));  
console.log(calculateDiscount(6000, 'regular', false));  
console.log(calculateDiscount(6000, 'member', false));   
console.log(calculateDiscount(6000, 'vip', false));      
console.log(calculateDiscount(6000, 'vip', true));       
console.log(calculateDiscount(6000, 'unknown', false));  