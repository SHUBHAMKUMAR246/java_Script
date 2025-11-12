
console.log('Hey'); // Call stack
function promise(){
    Promise.resolve().then(promise)
}
promise(); // Microtaskqueue
setTimeout(() => {
    console.log("Coming from Settimeout");
    },100); // Macrotaskqueue