const express=require("express");
const app=express();
const path=require("path");
let port=8080;
app.set("view engine","ejs");
//app.set("views", path.join(__dirname,"/views"));
// app.get("/",(req,res)=>{
//     res.render("home.ejs");
// });

app.listen(port,()=>{
    console.log("port is listening")
});
app.get("/id/:username",(req,res)=>{
    let{username}=req.params;
    const followers=["rahul","anjali"];
    console.log(username);
    res.render("instagram.ejs",{username,followers});
})
// app.use((req,res)=>{
//     console.log("req is send");
//     res.send("hi");
// });
// app.get("/apple",(req,res)=>{
//     res.send("appple ")
// });
// app.get("/search",(req,res)=>{
//     let {q}=req.query;
//     res.send(`you are on ${q}`);
// })
