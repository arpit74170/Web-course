//https://github.com/apna-college/wanderlust
const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const listingSchema=new Schema({
    title:{type:String,
            required:true,
    },
    description:String,
  //    image: {
  //   filename: "listingimage",
  //   url: String,
  // },
  image: {
  filename: {
    type: String,
    default: "listingimage"
  },
  url: {
    type:String,
    default:"https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
  }
},
    price:Number,
    location:String,
    country:String,
    review:[
      {
        type:Schema.Types.ObjectId,
        ref:"Review", 
      },
    ],
});

const Listing =mongoose.model("Listing",listingSchema);
module.exports=Listing;