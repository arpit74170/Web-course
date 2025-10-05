const express=require("express");
const ExpressError = require("./Expresserror");
const app=express();

port=8080;


// app.use((req,res,next)=>{
//     console.log("hola");
//     next();
//     console.log("hi");
  

// });


app.use((err,req,res,next)=>{
    let {token}=req.query;
    if(token==="give"){
          next();
    }
    else{
        throw new ExpressError(401,"wrong password")
    }
    res.send(err);
    next(err);
  

});
app.get("/admin",(err,req,res)=>{
    // res.sen("eeror");
    throw new ExpressError(401,"you are not admin");

});
app.use((req,res)=>{
    req.date=new Date (Date.now()).toString();
    console.log(req.date);
})
app.listen(port,()=>{
console.log("started");
})