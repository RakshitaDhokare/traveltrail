const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const {listingSchema , reviewSchema} =require('../schema.js')
const {isLoggedIn ,isOwner ,validateListing } = require("../middleware.js")

const multer = require('multer')                   //used for parsing multipart/form-data 

const {storage} = require("../cloudConfig.js")
const upload = multer({storage})    //multer by default files la cloudinary chya storage madhe store karel
 
const listingController = require("../controllers/listing.js");

//index route

router.get("/" , wrapAsync(listingController.index));

// new route                             jr ya route chya aadhi id wala route takla tr error yeto bcz new la route madhe as id consider kel jat 
router.get("/new" ,isLoggedIn , listingController.renderNewForm);

//show route
router.get("/:id" ,wrapAsync(listingController.showListing));

//create route
router.post("/" ,isLoggedIn , upload.single('listing[image]'),  validateListing , wrapAsync(listingController.createListing));
// router.post("/" , (req , res)=>{
//     res.send(req.file);
// });

//edit route
router.get("/:id/edit" ,isLoggedIn, isOwner, wrapAsync(listingController.editListing))

//update route
router.put("/:id",isLoggedIn, isOwner , upload.single('listing[image]'),validateListing,wrapAsync(listingController.updateListing))

//delete route
router.delete("/:id" ,isLoggedIn,  isOwner,wrapAsync(listingController.destroyListing))

module.exports = router;   