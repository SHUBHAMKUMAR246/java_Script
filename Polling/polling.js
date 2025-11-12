var api = 
"https://api.cricapi.com/v1/currentMatches?apikey=877de0e4-8af4-4be4-bf53-dc1771ac4dfb&offset=0";

setInterval(()=>{
    fetch(api)
    .then((res)=>{
       return res.json()
    })
    .then((data)=>{
        console.log(data);
    })
    .catch((err)=>{
        console.log('error caught: ' ,err);
    });
},3000)
