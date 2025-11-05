if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}

console.log(process.env.SECRET);

const express = require("express");
const app = express();
const mongoose = require("mongoose");

const dbUrl = process.env.ATLASDB_URL;
const path = require("path");
const methodOverride = require("method-override");
const session = require("express-session")
const MongoStore = require('connect-mongo')
const ExpressError = require("./utils/ExpressError.js");
engine = require('ejs-mate');

const Review = require("./models/review.js");
const listings = require("./models/review.js");

const listingRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const flash = require("connect-flash")

const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

main().then(() => {
    console.log("connected");
}).catch(err => {
    console.log(err);
})
async function main() {
    await mongoose.connect(dbUrl);
} 


// views setup
app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname,"views"));
app.use(express.urlencoded({extended : true}));
app.use(methodOverride("_method"));
app.engine('ejs' , engine); 
app.use(express.static(path.join(__dirname , "/public")))


const store = MongoStore.create({
    mongoUrl : dbUrl,
    crypto : {
        secret : process.env.SECRET, 
    },
    touchAfter :24 * 3600,
})

store.on("error" , () => {
    console.log("error in mongo session store ", err)
})

const sessionOptions = {
    store ,
    secret : process.env.SECRET,
    resave : false,
    saveUninitialized : true,
    cookie : {
        expires : Date.now()+ 7 * 24 * 60 * 60 * 1000,
        maxAge : 7 * 24 * 60 * 60 * 1000,
        httpOnly : true,
    },
}


// app.get("/" , (req, res) => {
//     res.send('hi m root');
// })

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req , res , next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

// app.get("/demouser" , async(req, res) => {
//     let fakeUSer =  new User ( {
//         email : "abc@gmail.com",
//         username: "abc",
//     } );
//     let registeredUser = await User.register(fakeUSer , "hello");
//     res.send(registeredUser);
// })

// ya routes chya adhi nehmi session  ani flash la require karaych
app.use("/Listings" , listingRouter);
app.use("/Listings/:id/reviews", reviewsRouter);
app.use("/" ,userRouter);
app.all("*" , (req,res,next)=> {
    next(new ExpressError(404 , "page not found!"));
})

app.use((err,req,res,next)=> {
    let {statusCode=500 , message="something went wrong "} = err;
    //res.status(statusCode).send(message);
    res.status(statusCode).render("error.ejs" , { message });
})

app.listen(8080 , () => {
    console.log("server is listening");
})
