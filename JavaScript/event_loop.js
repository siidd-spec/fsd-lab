/* 
-Highest Priority Queues;
1. nextTick Queue: Callback opertaion after current operation completes;
2. MicroTask Queue: Promises callbacks, Async Await, etc;

-Event Loop Phases;
1. Timer Phase: setTimeOut, setInterval;
2. Pending Phase: Handles TCP Error;
3. Ideal Phase/Prepare Phase: Used by node.js;
4. Poll Phase: Input/Output, Files, etc;
5. Check Phase: setImmediate;
6. Close Phase: Used by close the Callback, etc;
*/


import fs from "fs";

console.log("Synchronus Task")

setTimeout(() =>{
    console.log("SetTimeOut");
}, 2000)

setInterval(function (){
    console.log("SetInterval");
}, 2000)

fs.writeFile("notes.txt", "Hello World", function(err){
    if(err){
        console.log(err);
        return
    }

    setTimeout(() =>{
        console.log("setTimeout inside fs write method");
    }, 0)
    setImmediate(() =>{
        console.log("setImmediate inside fs write method");
    })

    console.log("File has been written");
})

setImmediate(() =>{
    console.log("SetImmediate");
})

console.log("Another Synchronus Task")

Promise.resolve().then(() =>{
    console.log("Promise Resolved")
})

process.nextTick(() =>{
    console.log("Next Tick")
})