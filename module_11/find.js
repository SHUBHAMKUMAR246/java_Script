
let marks = [
    {
        first_name: 'Shubham',
        marks: 34,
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
let first_failed_student = marks.find((elem)=>{
    if(elem.marks<33){
        return true;
    }
    return false;
});
console.log(first_failed_student);
