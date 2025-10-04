function go(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            const shop =true;
            if(shop){
                resolve("i am going to the shop")
            }
        }, 5000);
    })
}
function buy(){
     return new Promise((resolve, reject) => {
        setTimeout(()=>{
            const product =true;
            if(product){
                resolve("collected the product")
            }
            else{
                reject("forget to collect the product")
            }
        },2000);
     })
}
function back(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const home=false;
            if(home){
                resolve("back to home")
            }
            else{
                reject("not returined home")
            }
        }, 5000);
    })
}

/*go()
//.then(a=>{console.log(a);return buy()})
//.then(b =>{console.log(b);return back()})
//.catch(c=>{console.log(c);})*/

async function  hello(){
    try{
        const a = await go()
        console.log(a);
        const b = await buy()
        console.log(b);
        const c = await home()
        console.log(c);
    } catch(e){console.log(e);

    }
    
}
hello();