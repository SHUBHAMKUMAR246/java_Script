
let para = document.getElementById('p_id')

let spn = document.createElement('span')

spn.innerText = 'Text coming straight away from Js';

spn.style.color = 'red';
spn.style.font = '100px';
spn.style.backgroundColor = 'Blue';
para.appendChild(spn)