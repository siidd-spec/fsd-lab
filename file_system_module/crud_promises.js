import fs from "fs/promises";

fs.writeFile("notes.txt", "FS module")
.then((response)=>{
    console.log("Response: ", response);
})
.catch((error)=>{
    console.log("Error: ", error);
})

fs.readFile("notes.txt", {encoding: "utf8"})
.then((response)=>{
    console.log("Response: ", response);
})
.catch((error)=>{
    console.log("Error: ", error.message);
})

async function updateFile(filename) {
    await fs.appendFile("notes.txt", "Convulution Neural Networks");
    console.log("File updated successfully");
}

updateFile("notes.txt");