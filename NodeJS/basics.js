
var age = 1;
let salary = 1000;
const fixed = 100;
//fixed = 10
age = 2
//console.log(fixed)
//console.log(age)

//const numbers = [2,3,4] --> we can add const array or remove some element
let numbers = [2,3,4,11]
//numbers = [23,4] --- it will give error
numbers.push(-1)
console.log(numbers)

const callback = (function(x,y){
    //return x - y; -- ASC and below are DESC
    return y - x;
})

//const callback_test = (function(x,y){
//    return y - x;
//})

numbers.sort(callback);
console.log(numbers);

//npm i -g nodemon
//nodemon basics.js
//nested callbacks




