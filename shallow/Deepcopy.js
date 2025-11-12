

const obj1 = {
    name: "Shubham",
    age: 22,
};
//const obj2 = {...obj1};
//console.log(obj1,obj2);
// Json parse + json stringify

//const obj2 = (JSON.stringify(obj1));
//console.log(obj2);
// console.log(JSON.stringify(obj2),obj1);
//console.log(JSON.parse(obj2));

const obj2 = JSON.parse(JSON.stringify(obj1));

obj1.age = 100;
console.log(obj1,obj2);