const express=require("express");
const app=express();
const port=2000;
app.use(express.urlencoded({extended:true}));


app.get("/register",(req,res)=>{
    let{username,password}=req.query;
    res.send(`get response ${username}`);
});

app.post("/register",(req,res)=>{
     let{username,password}=req.body;

    res.send(`post response ${username}`);
});
app.listen(port,()=>{
    console.log(`listen on port ${port}`);
});