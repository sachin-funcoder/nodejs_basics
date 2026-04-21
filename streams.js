const fs = require("fs");

const readableStream = fs.createReadStream("docs/hugefile.txt", "utf-8");
const writableStream = fs.createWriteStream("docs/hugefileCopy.txt");

readableStream.on("data", (chunk) => {
    console.log(chunk);
    writableStream.write(chunk);
})

readableStream.on("end", () => {
    console.log("done");
})  