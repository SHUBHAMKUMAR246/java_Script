const p1 = new Promise((res)=>{
    setTimeout(()=>{
        res("Runs after 2 secs");
    },2000);
});
const p2 = new Promise((res)=>{

    setTimeout(()=>{
        res('Runs after 1 secs');
    },1000);
});
const p3 = new Promise((res) =>{
    setTimeout(()=>{
        res('Runs after 0.5 secs');
    },500);
});
Promise.race([p1,p2,p3]).then((data)=>{
    console.log(data);
});