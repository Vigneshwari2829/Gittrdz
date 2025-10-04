/*function box1(){
   setTimeout(() => {console.log("open");
   }, 2000);
}
function box2(){
    setTimeout(() => {console.log("loading");
     }, 5000);
}
function box3(){
    setTimeout(() => {console.log("finish");
    }, 1000);
}
box1()
box2()
box3()*/

//callback

function go (callback){
    setTimeout(() => {
        console.log("going to hospital");
        callback();
        }, 2000);
}
function reach (callback){
    setTimeout(() => {
        console.log("Reached hospital");
        callback();
        }, 1000);
}

function back (callback){
    setTimeout(() => {
        console.log("Back to office");  
        callback();   
    }, 3000);
}

function home(){
    setTimeout(() => {
        console.log("Reached home safely");
        }, 5000);
}

go(()=>{
    reach(()=>{
        back(()=>{
            home(()=>{

            });
        });
    });
});