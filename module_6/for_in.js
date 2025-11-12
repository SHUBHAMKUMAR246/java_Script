const user = {
    name : "shubham",
    age : 22,
    occupation : "software engineer",
};

for(const keys in user){
    console.log(keys);
}

const arr = ['shubham', 22, 'student'];
for(const index in arr){
    console.log(index);
}