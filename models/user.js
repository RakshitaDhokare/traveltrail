const mongoose = require("mongoose");
const Schema  = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");   //  -->  schema madhe automatically username ani password add karte aapn schema madhe mention karaychi garaj nai
const userSchema = new Schema( {
      email : {
        type : String,
        required : true,
      },
} )
userSchema.plugin(passportLocalMongoose) ;
module.exports = mongoose.model('User' , userSchema);