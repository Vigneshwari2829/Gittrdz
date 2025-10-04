//callback

/*function brush (callback){
    setTimeout(() => {
        console.log("brush ur teeth");
        callback()
        
    }, 5000);
}
function bath(callback){
    setTimeout(() => {
        console.log("take a bath")
        callback()
    }, 1000);
}

//brush(bath)

function eat(callback){
    setTimeout(() => {
        console.log("eat faster")
        callback()
    }, 10000);
}

function bus(){
    setTimeout(() => {
        console.log("pickup the bus")
    }, 2000);
}
//eat()
//bus()

brush(()=>{
    bath(()=>{
        eat(()=>{
            bus(()=>{

            })
        })
    })
})*/

function brush(callback){
    setTimeout(() => {
        console.log("brushing")
        callback()
    }, 3000);
}
function bath (callback){
    setTimeout(() => {
        console.log("bathing")
        callback()
    }, 2000);
}

function eat(callback){
    setTimeout(() => {
        console.log("eating")
        callback()
    }, 4000);
}
function wait (callback){
    setTimeout(() => {
        console.log("(pasuse for 2seconds)")
        callback()
    }, 2000);
}
function bus(){
    setTimeout(() => {
        console.log("pickup the bus")
    }, 5000);
}

brush(()=>{
    bath(()=>{
        eat(()=>{
            wait(()=>{
                bus(()=>{

                })
            })
        })
    })
})