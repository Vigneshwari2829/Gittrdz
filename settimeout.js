//asynchromous
//synchtomous


function bottel1 (){
    setTimeout(() => {
        console.log("open");
    }, 5000);
}

function bottel2 (){
    setTimeout(() => {
        console.log("loading");
        
    }, 3000);
}


function bottel3(){
    setTimeout(() => {
        console.log("loading successful")
    }, 2000);
}
function bottel4(){
    setTimeout(() => {
        console.log("finish")
        
    }, 1000);
}

bottel1()
bottel2()
bottel3()
bottel4()