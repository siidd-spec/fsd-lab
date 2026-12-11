import fs from 'fs';

fs.stat("notes.txt", (err, stat)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log(stat);
})