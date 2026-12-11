import http from 'http'
import fs from 'fs'

const homePage = fs.readFileSync("./home.html",{encoding:"utf-8"})
const jsonData = fs.readFileSync("./config.json", {encoding: "utf-8"})

fs.readFileSync("./config.json",{encoding:"utf-8"})

const server = http.createServer((req,res)=>{
    // res.statusCode = 200;
    // res.setHeader("Content-Type","text/plain")
    res.writeHead(200, {
        "content-Type": "text/html"
    })
    // res.setHeader("Content-Type","application/json")
    // res.setHeader("Content-Type","text/html")
    // res.end("Hello From Server");
    if(req.url === '/'){
        res.end(homePage)
    }else if(req.url === "/about"){
        res.end("About Page");
    }else if(req.url ==="/config"){
        res.end(jsonData);
    }
    else{
        res.end("Page not found");
    }
}) 

server.listen(3000,()=>{
    console.log("Server is running.....");
})