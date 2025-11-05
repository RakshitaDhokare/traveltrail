const Listing = require("./models/listing");
const ExpressError  = require("./utils/ExpressError.js");
const {listingSchema , reviewSchema} = require("./schema.js");


module.exports.isLoggedIn = (req , res , next) =>{
    console.log(req.user);         //user cha login status disto undefined or log in (oobject)
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;                // both the functions are present in req object
        req.flash("error" , "you must have be loged in to create listing");
        res.redirect("/login");
    }
    next();
}

module.exports.savedRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }  
    next();
}
module.exports.isOwner =async(req,res,next)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner._id.equals (res.locals.currUser._id)){
        req.flash("error","you don't have permission to edit");
        
        return res.redirect(`/Listings/${id}`);
    }
    next();
}

module.exports.isReviewAuthor = async (req , res , next) => {
    let {id ,reviewId} = req.params;
    let review = await Review.findById(id); 
    if(!review.author.equals (res.locals.currUser._id)){
        req.flash("error","you are not author of this review");
        
        return res.redirect(`/Listings/${id}`);
    }
    next();
}

module.exports.validateListing = (req,res,next) => {
    let {error} = listingSchema.validate(req.body);
    if(error) {
        throw new ExpressError(400 , error);
    }else{
        next();
    }
}

module.exports.validateReview = (req,res,next) => {
    let {error} = reviewSchema.validate(req.body);
    if(error) {
        throw new ExpressError(400 , error);
    }else{
        next();
    }
}
