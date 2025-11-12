let arr = [1,2,3,4,5];

let user = {
    "First_name": 'Shubham',
    "Last_name": 'Kumar',
    "Age": 22,
    "Occupation": "Student",
    "Gender": "Male",
    array: arr
};
console.log(user);

let username = 'NAME';
let obj1 = {
    [username] : "Shubham",

};
console.log(obj1);

// using constructor
let obj3 = new Object();
obj3.name = "Shubham";
obj3.age = 22;
obj3.Gender = "Male";

console.log(obj3);