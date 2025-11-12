

let numbers = [2,4,6,8];
let allEven = numbers.every(num=>num%2==0);
console.log(allEven);


let arr = [2,4,6,8,10,4];

let every_arr = arr.every((elem)=>{
    return elem % 2 === 0;
});

console.log(every_arr);