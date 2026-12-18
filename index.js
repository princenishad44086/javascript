let P=1000;
let r=0.05;
let n=1;
let t=3;

let A=P*Math.pow((1+r/n) ,n*t);
let CompoundInterest=A-P;

console.log("Principal Amount:",P);
console.log("Rate Of Interest:",r*100+"%");
console.log("Time:",t+"year")
console.log("Compound Interest is:"+parseInt(CompoundInterest));
console.log("Final Amount:"+parseInt(A));
