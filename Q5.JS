
function trafficLightIfElse(color) {
    color = color.toLowerCase(); 
    
    if (color === "red") {
        console.log("STOP");
    } else if (color === "yellow") {
        console.log("GET READY");
    } else if (color === "green") {
        console.log("GO");
    } else {
        console.log("Invalid traffic light color");
    }
}


console.log("Using if-else statements:");
trafficLightIfElse("red");     
trafficLightIfElse("yellow");  
trafficLightIfElse("green");  
trafficLightIfElse("blue"); 


function trafficLightSwitch(color) {
    color = color.toLowerCase();
    
    switch(color) {
        case "red":
            console.log("STOP");
            break;
        case "yellow":
            console.log("GET READY");
            break;
        case "green":
            console.log("GO");
            break;
        default:
            console.log("Invalid traffic light color");
    }
}

// Test cases
console.log("\nUsing switch statements:");
trafficLightSwitch("red");     
trafficLightSwitch("yellow");  
trafficLightSwitch("green");   
trafficLightSwitch("blue");    
