

function asyncTask(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            let success = Math.random() > 0.5; // Random success or failure
            if(success){
                resolve("Task completed succcessfully");
            } else{
                reject("Task failed");
            }
        },1000);
    });
}

asyncTask().then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err);
}).finally(()=>{
    console.log("The promise has successfully ran");
});