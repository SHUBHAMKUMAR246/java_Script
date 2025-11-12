let arr = [1,2,3,4,5,"A","B","C","D"];
// accessing the elements

console.log(arr[3]);

arr[3] = 400; // updating
console.log(arr);

// deleting an element

let removed_value = arr.pop(); // delete the last element
let  removed_value1 = arr.pop(); 

console.log(removed_value);
console.log(removed_value1);
console.log(arr);