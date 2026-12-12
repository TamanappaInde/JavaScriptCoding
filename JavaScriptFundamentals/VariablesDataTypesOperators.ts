

let name1: string = "Tamanappa";
const age1: number = 35;
let salary1: number = 100000;
console.log(name1);
console.log(age1);
console.log(salary1);

// Arthematic Operators- swap two numbers without third number
let a: number = 10;
let b: number = 15;
a = a + b
b = a - b
a = a - b
console.log(a)
console.log(b)

// Number - check even or odd number
let num1: number = 20
if (num1 % 2 === 0) {
    console.log("Even")
} else {
    console.log("Odd")
}

// Find the largest number of three numbers
let a2 = 25
let b2 = 35
let c2 = 45
if (a2 >= b2 && a2 >= c2) {
    console.log(a2)
} else if (b2 >= c2 && b2 >= a2) {
    console.log(b2)
} else {
    console.log(c2)
}
