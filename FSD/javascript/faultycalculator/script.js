let ranndom=Math.random();
console.log(ranndom);

let a=prompt("enter a")
let b=prompt("enter b")
let c=prompt("enter operation")

let obj={
    "+":"-",
    "*":"+",
    "-":"/",
    "/":"**",
};




if(ranndom>0.1){
    console.log(`then result ${a} ${c} ${b} `)
    alert(`the result is ${eval(`${a} ${c} ${b}`)} `)
}
else{
    c=obj[c]
    alert(` the result is ${eval(`${a} ${c} ${b}`)} `)

}