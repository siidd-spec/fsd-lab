import fs from 'fs'

fs.symlink("notes.txt", "link.txt",(err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("Symbolic Link Created");
})

fs.lstat("./link.txt",(err,status) => {
    if(err){
        console.log(err)
        return;
    }
    console.log("Is Symbolic link", status.isSymbolicLink());
})

fs.rename("config.txt", "notes.txt",(err) => {
    if(err){
        console.log(err);
        return;
    }
    console.log("File name changed");
})