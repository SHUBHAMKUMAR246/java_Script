

let marks = [22,24,45,23,54,60,98,78,55,36];

// want to check if any of the student is falling - Failing criteria

let check = marks.some((elem,ind)=>{
    if(elem<33){
        return true;
    }
    else false;
})

console.log(check);


// Checking if an Array Contains Any Even Numbers
let numbers = [1,3,5,7,9];
let hasEven = numbers.some(num=>num%2===0);
console.log(hasEven);
