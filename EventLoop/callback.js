function a(){
    b()
console.log('Hi from fxn a');
}
function b(){
    c()
    console.log('Hi from fxn b');
}
function c(){
    console.log('Hi from fxn c');
}
a();
