console.log("Hello, World!");

//Variables - let can be changed the value

let name1: string = "Alice";
let age: number = 25;
let isStudent: boolean = true;
let dynamic: any = "Can be anything";

//const - value can't be changed

const PI: number = 3.14;


//Concatenation - noi chuoi
let firstName: string = "John";
let lastName: string = "Doe";
let fullName: string = firstName + " " + lastName;
console.log("Concatenation");
console.log(fullName); // Output: John Doe


//Interpolation
let greeting: string = `Hello, ${firstName} ${lastName}!`;
console.log("Interpolation");
console.log(greeting); // Output: Hello, John Doe!

//Objects

let person: { name: string; age: number } = {
    name: "Alice",
    age: 30
};
console.log("Objects")
console.log(person.name); // Output: Alice

//Arrays

let numbers: number[] = [1, 2, 3, 4];
let names: Array<string> = ["Alice", "Bob", "Charlie"];
console.log(numbers[0]); // Output: 1
console.log(names.length); // Output: 3