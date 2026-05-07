// All the data types in JavaScript are categorized into two types: Primitive and Non-Primitive data types.
// all are in lowercase letters.
// Primitive data types include: String, Number, Boolean, Null, Undefined, Symbol, and BigInt.
// Non-Primitive data types include: Object, Array, Function, etc.

//example of string data type . All words are enclosed in single or double quotes or backticks they are called string data type. String data type is used to represent text. It can contain letters, numbers, and special characters.
let name = 'Aman Raj';
let city = "Delhi";
let message = `hello user`;

console.log(name);
console.log(city);
console.log(message);

//example of number data type. Number data type is used to represent numeric values. It can be an integer or a floating-point number.
let age = 18;
let price = 99.99;
console.log(age);
console.log(price);
 
//example of boolean data type. Boolean data type is used to represent logical values. It can be either true or false.
let isStudent = true;
let isEmployed = false;
console.log(isStudent);
console.log(isEmployed);

//example of null data type. Null data type is used to represent the absence of any value. It is a special value that indicates that a variable has no value.
let emptyValue = null;
console.log(emptyValue);

//example of undefined data type. Undefined data type is used to represent a variable that has been declared but has not been assigned a value.
let uninitializedVariable;
console.log(uninitializedVariable);

//example of symbol data type. Symbol data type is used to represent unique identifiers. It is a primitive data type that is used to create unique values that can be used as keys in objects.
let uniqueId = Symbol('id');
console.log(uniqueId);

//example of BigInt data type. BigInt data type is used to represent large integers that cannot be represented by the Number data type. It is a primitive data type that can represent integers with arbitrary precision.
let bigNumber = BigInt(123456789012345678901234567890);
console.log(bigNumber); 

//example of object data type. Object data type is used to represent complex data structures. It is a non-primitive data type that can contain multiple values and properties.
let person = {
    name: "Aman Raj",
    age: 18,
    city: "Delhi"
};
console.log(person);