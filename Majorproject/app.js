const express=require("express");
const app=express();
const mongoose=require("mongoose");
const Listings=require("../Majorproject/models/listing.js");
const path=require("path");
const methodOverride=require("method-override");
const { redirect } = require("react-router-dom");
const { error } = require("console");
const ejsMate=require("ejs-mate");
app.engine("ejs",ejsMate);
const{listingSchema}=require("./schema.js");
const wrapAsync=require("../Majorproject/utils/wrapAsync.js");

const ExpressError = require("../Majorproject/utils/ExpressError.js");
const Review=require("./models/review.js");
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));

const MONGO_URL="mongodb+srv://agrawalarpit1020_db_user:puuTd5c2UkUsphlR@listing.ihdngrw.mongodb.net/?retryWrites=true&w=majority&appName=Listing";
main()
.then(()=>{
    console.log("connected");
})
.catch((err)=>{
console.log("error ");
})

const validateListings=(req,res,next)=>{
    let {error} =listingsSchema.validate(req.body);
    
    if(error){
        let errMsg=error.details.map((el) =>el.message).join(",");
        throw new ExpressError(400,errmsg);
    }
    else{next();}
}
//puuTd5c2UkUsphlR
async function main(){
    await mongoose.connect(MONGO_URL);
}

app.get("/",(req,res)=>{
    res.send("hi i am server");
});





app.get("/listings",wrapAsync(async(req,res)=>{
    try{
const allListings=await Listings.find({});
    res.render("index.ejs",{allListings});
    }
    catch(err){
        next(err);
    }
    
}));



app.get("/listing/new",(req,res)=>{
    res.render("new.ejs");
})
app.post("/listings",
    // validateListings,
    wrapAsync(async(req,res)=>{
    // let{title,desciption,image url,price,country,location}=req.body;
    const newListing= new Listings(req.body.listing);
   let result =listingSchema.validate(req.body);
   console.log(result); 
   await newListing.save();
    res.redirect("/listings");
    console.log(newListing);
    
})
);

app.get("/listings/:id",wrapAsync(async(req,res)=>{
   

    let {id}=req.params
    const listings=await(Listings.findById(id));
     res.render("show.ejs",{listings});
     console.log(id);

}));
// app.delete("/listing/:id",(req,res)=>{
//     let {id}=req.params;
//     posts=posts.filter((p) =>id!==p.id);
//     res.redirect("/posts")
// })

// app.get("/listing/:id/edit",async(req,res)=>{
//      let {id}=req.params
//     const listings=await(listings.findById(id));
//     res.render("edit.ejs",{listings})
  
// });
// app.get("/listings/:id/edit", async (req, res) => {
//   let { id } = req.params;
//   const listings = await listings.findById(id);
//   res.render("listings/edit.ejs", {Listing});
// });
app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
  let { id } = req.params;
  const listing = await Listings.findById(id); // ✅ use model, not variable
  res.render("edit.ejs", { listing });
//   res.redirect("/listings");        // ✅ pass correct variable
}));


// app.put("/listings/:id", async (req, res) => {
//   let { id } = req.params;
//   await Listing.findByIdAndUpdate(id, { ...req.body.listing });
//   res.redirect(`/listings/${id}`);
// });
app.put("/listings/:id",    validateListings,
     wrapAsync(async (req, res) => {
  
    let { id } = req.params;
    await Listings.findByIdAndUpdate(id, { ...req.body.listing }, { runValidators: true });
    res.redirect(`/listings/${id}`);

  
}));
app.delete("/listings/:id",async(req,res)=>{
       let { id } = req.params;
       let deletedListing=await Listings.findByIdAndDelete(id);
       Listings.findByIdAndDelete(id);
    //    console.log(deletedListings);
       res.redirect("/listings");
});

//review post route
app.post("/listings/:id/reviews",async (req,res)=>{
    let listing=await Listings.findById(req.params.id);
    let newReview=new Review(req.body.review);
    listing.review.push(newReview);
    await newReview.save();
    await listing.save();
    console.log("new review saved");
    res.send("new review save");
});

// app.get("/testListing",async(req,res)=>{
//      let sampleListing=new Listing({
//         title:"MY villa",
//         description:"by thebeach",
//         price:1200,
//         image:"",
//         location:"agra",
//         country:"india"
//      })
//      await sampleListing.save();
//      console.log("sample save");
//      res.send("succesfully send");
// });


app.use("/",(req,res,next)=>{
    next(new ExpressError(404,"page not found"));
});

// error handing 
app.use((err, req, res, next) => {
    const { statusCode = 500, message = "Something went wrong" } = err;
    // res.status(statusCode).send(message);
    res.render("error.ejs",{message});
});


app.listen(8080,()=>{
    console.log("server started");
});

