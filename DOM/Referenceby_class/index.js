
// alert('Hello');

let items = Array.from(document.getElementsByClassName('li_itm'));
let hdr = document.getElementById('hi_itm');
console.log(items);

for(let i=0;i<items.length;i++){
    console.log(items[i].innerText);

}

// console.log(hdr);