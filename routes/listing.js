const express = require("express");
const router = express.Router();
const { isLoggedIn, isOwner } = require("../middleware");

const { listingSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const listingcontroller = require("../controllers/lisitngs.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage })

// 🔹 Validation Middleware
const validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map(el => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

router.get("/new", isLoggedIn,listingcontroller.renderNewForm);

router.route("/")
.get( wrapAsync(listingcontroller.index))
.post(
  isLoggedIn,
 upload.single('listing[image]'), validateListing,
  wrapAsync(listingcontroller.createListing)
);


router.route("/:id")
 .get( wrapAsync(listingcontroller.showListing))
.put(isLoggedIn,isOwner, validateListing, wrapAsync(listingcontroller.updateListing))
.delete( isLoggedIn,isOwner, wrapAsync(listingcontroller.deleteListing))

// NEW


// EDIT
router.get("/:id/edit", isLoggedIn,isOwner, wrapAsync(listingcontroller.editForm));


module.exports = router;