function greet(username, callback, callback2){
    console.log("Welcome")
    setTimeout(() => {
        callback(username)
    }, 1000);
}

greet("John", (username) => {
    console.log(username)
})


