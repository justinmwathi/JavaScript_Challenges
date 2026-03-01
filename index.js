//Objects and Functions
let person={
    name:"Justin",
    age:19,
    country:"Kenya"
}

function logData(){
    console.log(`${person.name} is ${person.age} years old and lives in ${person.country}`)
}

logData();

//If...else if statements
let age=17;
let price="";
if(age<6){
price="free";
}else if(age >=6 && age<=17){
    price="child discount"
    console.log(price)
}else if(age>=18 && age<=26){
    price="student discount"
    console.log(price)
}else if(age>=27 && age<=66){
    price="Full price"
    console.log(price)
}else{
    price="Senior citizen discount"
    console.log(price)
}

//Loops and Arrays
//let largeCountries=["China","India","USA","Indonesia","Pakistan"]
/*for(let i=0;i<largeCountries.length;i++){
    console.log(`- ${largeCountries[i]}`);
}*/

//push,pop,shift,unshift
let largeCountries=["Tuvalu","India","USA","Indonesia","Monaco"]
largeCountries.pop();
largeCountries.push("Pakistan");
largeCountries.shift();
largeCountries.unshift("China");
console.log(largeCountries);


//Logical operators
let dayOfMonth=13;
let weekDay="Friday";

if(dayOfMonth===13 && weekDay==="Friday"){
    console.log("SPOOKED!!");
}else{
    console.log("Relax,it's not Friday the 13th");
}

//Rock,paper,scissors
let hands=["rock","paper","scissors"];

function randomHands(){
    return hands[Math.floor(Math.random()*hands.length)];
}

console.log(randomHands());