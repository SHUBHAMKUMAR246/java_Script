
let mainbody = document.getElementById('pagebody');
let btn = document.getElementById('toggleBtn');

let isDark = false;
function toggle(){
    if(isDark===false){
        mainbody.style.backgroundColor = 'black';
        btn.innerText = 'Light Theme';
    }
    else{
        mainbody.style.backgroundColor = 'white';
        btn.innerText = 'Dark Theme';
    }
    isDark = !isDark;
}