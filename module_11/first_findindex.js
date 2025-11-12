

let marks = [
    {
        first_name: 'Shubham',
        marks: 14,
    },
    {
        first_name: 'Roy',
        marks: 13,
    },
    {
        first_name: 'Ritu',
        marks: 45,
    },
    {
        first_name:'Roy',
        marks:45,
    },
];

// We want to get the index of the first failing student.

let first_failed_student_index = marks.findIndex((elem)=>{
    if(elem.marks<33){
        return true;
    }
     else return false;
});

console.log(first_failed_student_index);