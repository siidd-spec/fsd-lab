import fs from 'fs'

const readStream = fs.createReadStream("notes.txt", (chunk) => {
    console.log("Data Recieved: ");
    console.log(chunk);
})

readStream.on("end", () => {
    console.log("Data end");
})

readStream.on("error", (error) => {
    console.log(error);
})

const writeStream = fs.createWriteStream("output.txt")

writeStream.on("finish", () => {
    console.log("Write operation finish");
})

readStream.pipe(writeStream)  