const fs = require('fs');

// fs.writeFile("hey.text", "hello kise ho", function(err){
//   if(err) console.error(err);
//   console.log("done");
// });
// fs.appendFile("hey.text", "main toh acha hu", function(err){
//   if(err) console.error(err);
//   console.log("done");
// });

// fs.rename("hey.text","hello.text", function(err){
//   console.error(err);
//   console.log("donee");
// })

// fs.copyFile("hello.text","./copy/chacha.txt",function(err){
//    if(err) console.error(err.message);
//    else console.log("done");

// })

// fs.unlink("./copy/chacha.txt", function(err){
//    if(err) console.error(err);
//    else console.log("done");
// })


// fs.rmdir("./copy",{recursive:true}, function(err){
//   if(err) console.error(err);
//   else console.log("removed");
// })

// fs.rm("./copy",{recursive:true}, function(err){
//   if(err) console.error(err);
//   else console.log("removed");
// })

const http = require("http");
const server = http.createServer(function(req,res){
  res.end("hello world");
})

server.listen(3000);
