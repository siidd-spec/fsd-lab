const promise1 = new Promise((resolve, reject) =>{
    let user = false
    if(!user){
        reject({
            status: "fail",
            message: new Error("User not fetched")
        })
    }
    else{
        resolve({
            username: "John Doe",
            location: "New Delhi"
        })
    }
})

const promise2 = new Promise((resolve, reject) =>{

    
    let orders = true
    if(orders){
        resolve({
            orderId: 101,
            orderName: "SmartPhone"
        })
    }
    else{
        reject({
            status: "fail",
            message: new Error("Order not fetched")
        })
    }
})

// Promise.all([promise1, promise2])
// .then((response) =>{
//     console.log(response);
// })
// .catch((error) =>{
//     console.log(error.message);
// })

// Promise.race([promise1, promise2])
// .then((response) =>{
//     console.log(response);
// })
// .catch((error) =>{
//     console.log(error.message);
// })

// Promise.allSettled([promise1, promise2])
// .then((response) =>{
//     console.log(response);
// })
// .catch((error) =>{
//     console.log(error.message);
// })

// Promise.any([promise1, promise2])
// .then((response) =>{
//     console.log(response);
// })
// .catch((error) =>{
//     console.log(error.message);
// })

function anyMethodOutput(promise1, promise2) {
    Promise.any([promise1, promise2])
    .then((response) => {
        console.log(response)
    })
    .catch((error) => {
        console.log(error.message)
    });
}

// async function getData(){
//     let data = await anyMethodOutput(promise1, promise2)
//     console.log(data);
// }

async function getData(){
    try{
        let data = await anyMethodOutput(promise1, promise2);
        console.log(data)
    }
    catch(error){
        console.log(error)
    }
}

getData()