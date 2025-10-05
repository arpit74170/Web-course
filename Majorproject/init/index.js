const express=require('express');
const mongoose=require('mongoose');
const initData=require("./data.js");
const Listings=require("../models/listing.js");



const MONGO_URL="mongodb+srv://agrawalarpit1020_db_user:puuTd5c2UkUsphlR@listing.ihdngrw.mongodb.net/?retryWrites=true&w=majority&appName=Listing";
main()
.then(()=>{
    console.log("connected");
})
.catch((err)=>{
console.log("error ");
})

//puuTd5c2UkUsphlR
async function main(){
    await mongoose.connect(MONGO_URL);
}

// const initDB=async () =>{
//     await Listings.deleteMany({});
//     await Listings.insertMany(initData.data);
//     console.log("data is inserted" );
// };
initDB();