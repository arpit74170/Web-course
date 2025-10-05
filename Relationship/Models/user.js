const mongoose = require("mongoose");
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

// Define the schema with _id disabled for subdocuments
const addressSchema = new Schema(
  {
    location: String,
    city: String,
  },
  { _id: false }
);

const userSchema = new Schema({
  username: String,
  addresses: [addressSchema],
});

const User = mongoose.model("User", userSchema);

// Add a new user
const addUsers = async () => {
  const newUser = new User({
    username: "sherlock",
    addresses: [
      {
        location: "baker street",
        city: "london",
      },
    ],
  });

  const result = await newUser.save();
  console.log("User saved:", result);
};

addUsers();
