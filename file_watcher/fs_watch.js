import fs from 'fs'

const watcher = fs.watch("notes.txt", (filename, eventType) => {
    console.log("Filename: ", filename);
    console.log("Event: ", eventType);
})


setTimeout(() => {
    watcher.close();
}, 3000)