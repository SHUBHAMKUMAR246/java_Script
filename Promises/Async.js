
async function getdata(){
    try{
    const res = await fetch("https://jplaceholder.typicode.com/posts/1");
    const data = await res.json();
    console.log(data);
}  catch(err){
    console.log(err);
}
}
getdata();