const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const methodOverride=require("method-override");
const { v4: uuidv4 } = require('uuid');
 // ⇨ '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed'
app.use(methodOverride("_method"));

app.use(express.urlencoded({extended:true}));
app.use(express.json());


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));


let posts=[
    {
        id:uuidv4(),
        username:"arpit",
        content:"I luv code"

    },
        {
             id:uuidv4(),
        username:"a",
        content:" code"

    },
        {
             id:uuidv4(),
        username:"r",
        content:" luv code"

    },
    
];


app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/posts",(req,res)=>{
    let id=uuidv4();
    let {username,content}=req.body;
    posts.push({id,username,content});
    console.log(req.body);
    
    res.redirect("/posts")
})
app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p) =>id===p.id);
    console.log(post);
    res.render("show.ejs",{post});
  
});
app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
     let newContent=req.body.content;
  let post=posts.find((p) =>id===p.id);
      post.content=newContent; 
     console.log(newContent);
     res.redirect("/posts");
     console.log(post);
    res.send("working");
  
});
app.get("/posts/:id/edit",(req,res)=>{
    let {id,username}=req.params;
    let post=posts.find((p) =>id===p.id);
    res.render("edit.ejs",{post });
    // 
})

app.delete("/posts/:id",(req,res)=>{
    let {id,username}=req.params;
    posts=posts.filter((p) =>id!==p.id);
    res.redirect("/posts")
})
app.listen(port,()=>{
    console.log(`listen on ${port}` );
});