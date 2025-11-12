
let success = false;
//let success = true;
// Making Promise
let promise = new Promise(function(resolve,reject){
    if(success){
        resolve("Promise Fulfilled");
    }
    else {
        reject("Promise Unsuccessful");
    }
});

// 
promise
   .then((msg)=>{
    console.log(msg);
})
.catch((err) =>{
    console.log(err);
});