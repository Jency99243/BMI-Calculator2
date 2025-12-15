function calculatebmi() {
    let weight = Number(prompt("Enter your weight (in kg):"));
    let height = Number(prompt("Enter your height (in cm):"));

    let bmi = weight / ((height/100)**2);
    let category=""

    
    if(bmi<18.5){
        category="Your BMI indicates that you are UNDERweight!";
    }
    else if(bmi>=18.5 && bmi<25){
        category="Your BMI indicates that you are NORMAL weight!";

    }
    else if(bmi>=25 && bmi<30){
        category="Your BMI indicates that you are OVERweight!"
    }
    else{
        category="Your BMI indicates that you are in OBESITY category!"
    }
    alert(`Your BMI is ${bmi.toFixed(2)} ,${category}`);
    
}
