// const http = require("http");

// const server = http.createServer((req, res) => {
//   if (req.method === "GET" && req.url === "/api/products") {
//     res.write("products");
//     res.end();
//   }
// });

// server.listen(5500, () => console.log("listen to port 5500"));


const express = require("express");
const app = express()

app.get("/api/products",(req, res)=>{
    res.send("products")
})

app.listen(5500, () => console.log("listen to port 5500"));