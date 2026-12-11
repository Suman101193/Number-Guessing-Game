//var  name= window.prompt("Please enter your name:");
//console.log(`Hello, ${name}! Welcome! Lets play a number guessing game!`);

const min=1;
const max=100;
let running=true;
let attempts=0;
var guess;
const answer= Math.floor(Math.random()*(max-min+1))+min;

while(running){
    guess= (window.prompt(`Please enter your number between ${min} and ${max}`));
    guess =Number(guess);
        
        if(isNaN(guess)){
            console.log(`Invalid input! Please enter a valid number between ${min} and ${max}.`);
            window.alert(`Invalid input! Please enter your number between ${min} and ${max}:`);
        }
        else if(guess<min || guess>max){
            console.log(`Invalid input! Please enter a number between ${min} and ${max}.`);
            window.alert(` Invalid input! Please enter your number between ${min} and ${max}:`);
        }
        else {
            attempts++;
            if(guess>answer){
                console.log(`${guess} is too high.`);
                window.alert(`${guess} is too high.`);
                }
            else if(guess<answer){
                console.log(`${guess} is too low.`);
                window.alert(`${guess} is too low.`);
            }
            else{
                console.log(`Congratulations! You guessed the correct number ${answer}! ${attempts} attempts.`);
                window.alert(`Congratulations! You guessed the correct number ${answer}! ${attempts} attempts.`); 
                running=false;
        } 
    }
    
}
