const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderLust";

async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("connected to mongo db");

    await initDB();   // DB initialize yahin call karo
  } catch (err) {
    console.log(err);
  }
}

main();

const initDB = async () => {
  try {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) =>({
      ...obj,owner:"699ac62d0b8ec5fcedac935f"})),
      
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
  } catch (err) {
    console.log(err);
  }
};
