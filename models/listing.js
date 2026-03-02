const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },

  description: String,

  image: {
    usrl:String, 
    filename: {
      type: String,
      default: "listingimage",
    },
    url: {
      type: String,
      default:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQf5JbWUQApKbde0mcDHJ-DxU3llLO1070PA&s",
    },
  },

  price: Number,
  location: String,
  country: String,
  reviews:[{
    type:Schema.Types.ObjectId,
    ref:"review", 
  }],
  owner:{
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  category:{
    type:String ,
    enum :["mountains","arctic","farms","deserts"] ,
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
