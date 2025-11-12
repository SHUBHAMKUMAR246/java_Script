

let words = ['Apple','Banana','Cherry','Date'];
let longWords = words.filter(word=>word.length>5);
console.log(longWords);

let numbers = [1,2,3,4,5,6];
let evenNumbers = numbers.filter(num=>num%2===0);
console.log(evenNumbers);


let marks = [
    {
        first_name: 'Shubham',
        marks: 50,
    },
    {
        first_name: 'Daya',
        marks: 60,
    },
    {
        first_name: 'Ritesh',
        marks: 15,
    },
    {
        first_name: 'Ashk',
        marks: 20,
    },
    {
        first_name:'Sumit',
        marks: 66,
    },
];

// I want list of all the names of the student (first_name) who are failing 

let failing_student = marks.filter((elem,ind)=>{
    if(elem.marks<33){
        return true;

    }else return false;
});
//console.log(failing_student);

for(let i=0;i<failing_student.length;i++){
    console.log(failing_student[i].first_name);
}