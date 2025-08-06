a=[1,2,7,8,6,0,]

const greaterthanthree = (e)=>{     // arrow funvtion 
    if(e>3){
        return true;
    }
    return false;
}

let newarr=a.map((e)=>{
    return e**2
})
console.log(newarr)

console.log(a.filter(greaterthanthree))