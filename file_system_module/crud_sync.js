import fs from 'fs'
// const fs = require("fs")

fs.writeFileSync("notes.txt", "Hello World")

// const data = fs.readFileSync("notes.txt", "utf8")
const data = fs.readFileSync("notes.txt", {encoding : "utf8"})
console.log(data)

// Update operation
fs.appendFileSync("notes.txt", "Hello Node.js")

const data1 = fs.readFileSync("notes.txt", "utf8")
console.log(data1)

// Delete operation
fs.rmSync("notes.txt")