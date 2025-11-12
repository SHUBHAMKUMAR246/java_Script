

//console.log(Math.random());

//console.log(Math.floor(Math.random()));

//console.log(Math.floor(Math.random()*10));



const amount = 100;
const CardNum = 3497;
const otp = (
    ""+ Math.floor(Math.random() * 10) +
      Math.floor(Math.random() * 10) +
      Math.floor(Math.random() * 10) +
      Math.floor(Math.random() * 10) +
      Math.floor(Math.random() * 10) +
      Math.floor(Math.random() * 10) 
);

const msg = `Your OTP for rupees ${amount} with card number ending with xx${CardNum} is ${otp}`;
console.log(msg);

