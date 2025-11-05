const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js")

const listingSchema = new Schema({
    title : {
        type : String,
        required : true,
    },
    description : String,
    image : {
        url : String,
        filename : String,
        // filename : {
        //     type : String,
        // },
        // url : {
        //     type :String,
        // },
        //default :"https://media.istockphoto.com/id/168301497/photo/luxurious-hawaiian-5-star-resort.jpg?s=2048x2048&w=is&k=20&c=kPf96byhET52pgF9JfNPjR2nrH2l8ribdGiYL3ah2Fs=",
        //type :String,
        //set: (v) => v === "" ? "https://media.istockphoto.com/id/168301497/photo/luxurious-hawaiian-5-star-resort.jpg?s=2048x2048&w=is&k=20&c=kPf96byhET52pgF9JfNPjR2nrH2l8ribdGiYL3ah2Fs=" : v,  
    },
    price : Number,
    location : String,
    country : String,
    reviews: [{
        type: Schema.Types.ObjectId,
        ref : "Review",
    }],
    owner:{
        type: Schema.Types.ObjectId,
        ref:"User",
    }

})

listingSchema.post("findOneAndDelete" , async(listing) => {
    if(listing){
    await Review.deleteMany({_id :{$in: listing.reviews}})
    }
})
const Listing = mongoose.model("Listing" , listingSchema);
module.exports = Listing;