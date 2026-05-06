const fs = require("fs");

fs.readFile("./input.txt","utf8",(error,data)=>{
    if(error){
        console.log(error.message);
        return;
    }

    const lines = data.trim().split("\n").length;
    const words = data.trim().split(/\s+/).length;

    const message = `Total lines : ${lines} \n Total words : ${words}`;
    fs.writeFile("output.txt",message,(error)=>{
        if(error){
            console.log(error.message);
            return;
        }
        console.log("successfully write output");
    })
    
});

