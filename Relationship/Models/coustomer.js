const mongoose =require("mongoose");
const { Schema } = mongoose;

// Connect to MongoDB
main()
  .then(() => console.log("Connection successful"))
  .catch(err => console.log("Connection error:", err));

async function main() {
  await mongoose.connect(
    "mongodb+srv://Arpit:Arpit%40123@cluster0.f8y0mwt.mongodb.net/myDatabase?retryWrites=true&w=majority&appName=Cluster0"
  );
}

// Define Order schema
const orderSchema = new Schema({
  item: String,
  price: Number,
});



const coustomerSchema=new Schema({
    name:String,
    orders:[
        {
            type:Schema.Types.ObjectId,
            ref:"Order",
        },
    ],
});


// middlewares
coustomerSchema.pre("findOneAndDelete",async()=>{
    console.log("pre middleware");
});
// coustomerSchema.post("findOneAndDelete",async()=>{
//     console.log("post middleware");
// });

// Pre middleware: get doc before deletion
coustomerSchema.pre("findOneAndDelete", async function(next) {
  this._docToDelete = await this.model.findOne(this.getFilter());
  next();
});

// Post middleware: delete related orders
coustomerSchema.post("findOneAndDelete", async function() {
  const doc = this._docToDelete;
  if (doc && doc.orders && doc.orders.length > 0) {
    const result = await Order.deleteMany({ _id: { $in: doc.orders } });
    console.log(`Deleted ${result.deletedCount} orders linked to customer ${doc._id}`);
  } else {
    console.log("No orders found to delete for this customer.");
  }
});


const Order = mongoose.model("Order", orderSchema);
const coustomer = mongoose.model("Coustomer",   coustomerSchema);


// insert coustomer
const addCoustomer=async()=>{
    let cust1=new coustomer({
        name:"priya"
    });
    let order1=await Order.findOne({item:"pizza"});
    // let order1=await populate("chips");
    let order2=await Order.findOne({item:"choclate"});
    cust1.orders.push(order1);
    cust1.orders.push(order2);
    let result=await   cust1.save();
    console.log(result);


let  result1=await coustomer.find({}).populate("orders");
console.log(result1);
};
addCoustomer();

// Insert multiple orders
const addOrder = async () => {
  const result2 = await Order.insertMany([
    { item: "pizza2", price: 15 },
    { item: "pasta2", price: 15 },
    { item: "pasty2", price: 25 },
    { item: "brownie2", price: 15 },
  ]);

  console.log("Orders inserted:", result2);
};



//function to delete customer
const delcust=async()=>{
let data =await coustomer.findByIdAndDelete('68e0e9bd29b3111be5dbfe27');
console.log(data);

};

delcust();

//deleteorder
const delorder=async()=>{
let data =await Order.deleteMany({});
console.log(data);

};
// delorder();
// addOrder();
 //node coustomer.js
