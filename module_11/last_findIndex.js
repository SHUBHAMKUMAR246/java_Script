let marks = [
    {
        first_name: 'Shubham',
        marks: 34,
    },
    {
        first_name: 'Roy',
        marks: 43,
    },
    {
        first_name: 'Ritu',
        marks: 45,
    },
    {
        first_name:'Roy',
        marks:15,
    },
];

// we want to  find the last failed student.
let last_failed_student_index = marks.findLastIndex((elem)=>{
    if(elem.marks<33){
        return true;
    }
      else  return false;
});
console.log(last_failed_student_index);



let numbers = [1,3,7,8,10,6];
let lastEvenIndex = numbers.findLastIndex(num=>num%2===0);
console.log(lastEvenIndex);
