const fs = require('fs')

// if(!fs.existsSync("new")){
// fs.mkdir("new", (e) => {
//     if(e) console.log(e);
//     else console.log("directory created");

// })
// }
// else{
//     console.log("directory already exists");
// }


// fs.writeFile("new/bio.txt", "Hello my name is sachin", (e) => {
//     if(e) console.log(e);
//     else console.log("file created");
// })

// fs.appendFile("new/bio.txt", "\nI am a student", (e) => {
//     if(e) console.log(e);
//     else console.log("file appended");
// })

// fs.readFile("new/bio.txt", (e, data) => {
//     if(e) console.log(e);
//     else console.log(data.toString());
// })

// if(fs.existsSync("new/bio.txt")){
//     fs.unlink("new/bio.txt", (e) => {
//         if(e) console.log(e);
//         else console.log("file deleted");
//     })
// }

if(!fs.existsSync("new")){
    fs.rmdir("new", (e) => {
        if(e) console.log(e);
        else console.log("directory deleted");
    })
}