
function data(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({user:'Shubham',age:22})
        },1000)
    })
}

data().then((res)=>{
    console.log(res);
});