const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async(req , res) =>{
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review)
    newReview.author = req.user._id;  
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    req.flash("success" , "new reviews created")
   res.redirect(`/Listings/${listing._id}`);
}

module.exports.deleteReview = async (req , res) => {
    let {id , reviewId} =req.params;
    Review.findByIdAndDelete(reviewId)
    await Listing.findByIdAndUpdate(id , {$pull: {reviews: reviewId}})
    await Review.findById(reviewId);
    req.flash("success" , "new reviews deleted")
    res.redirect(`/Listings/${id}`)
}