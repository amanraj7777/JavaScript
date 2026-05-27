/*Arthimatic Operators in javascript are :
addition : +
subtraction : -
multiplication : *
division : /
modulus : % (gives the remainder)
power : ** 
*/

let a = 10;
let b = 3;

console.log("Addition : " + (a + b)); // 13
console.log("Subtraction : " + (a - b)); // 7
console.log("Multiplication : " + (a * b)); // 30
console.log("Division : " + (a / b)); // 3.3333333333333335
console.log("Modulus : " + (a % b)); // 1
console.log("Power : " + (a ** b)); // 1000 

//Avoid these mistakes while using arthimatic operators in javascript

console.log("5" + 2); // "52" (string concatenation)
console.log("5" - 2); // 3 (string is converted to number)
console.log("5" * 2); // 10 (string is converted to number)
console.log("5" / 2); // 2.5 (string is converted to number)
console.log("5" % 2); // 1 (string is converted to number)
console.log("5" ** 2); // 25 (string is converted to number)  
