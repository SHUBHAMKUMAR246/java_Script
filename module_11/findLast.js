

let marks = [
    {
        first_name: 'Shubham',
        marks: 34,
    },
    {
        first_name: 'Roy',
        marks: 23,
    },
    {
        first_name: 'Ritika',
        marks: 15,
    },
    {
        first_name:'Roy',
        marks:45,
    },
];
let last_failed_student = marks.findLast((elem)=>{
    if(elem.marks<33){
        return true;
    }
    return false;
});
console.log(last_failed_student.first_name);

