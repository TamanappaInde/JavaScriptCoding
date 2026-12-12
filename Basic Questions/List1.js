// List
let numbers = [10, 20, 30, 30, 40]
numbers.forEach(num => {
    console.log(num)
})

// Find the largest number in array
let largest = Math.max(...numbers)
console.log(largest)


function findlargest(arr) {
    let largest2 = 0;
    for (let num of arr) {
        if (num > largest2) {
            largest2 = num;
        } 
    }
    return largest2;
}
console.log(findlargest([24, 34, 56, 76, 87]))

