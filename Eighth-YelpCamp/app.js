import "dotenv/config";
import express from "express";
import path from 'path';
import methodOverride from "method-override";
import mongoose from "mongoose";
import { fileURLToPath } from 'url';
import ExpressError from './utils/ExpressError.js';
import campgroundRouter from "./routes/campgrounds.js";
import reviewRouter from "./routes/reviews.js";
import userRouter from "./routes/users.js";
import session from "express-session";
import flash from "connect-flash";
import passport from "passport";
import localStrategy from "passport-local";
import User from "./models/user.js";
import mongoSanitize from "express-mongo-sanitize";
import helmet from "helmet";
import MongoStore from 'connect-mongo'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const dbUrl = process.env.DB_URL || 'mongodb://127.0.0.1:27017/yelp-camp';

mongoose.connect().then((dbUrl) => {
    console.log("connected to the mongo database successfully!!".toUpperCase());
}).catch((err) => {
    console.log("an error occured while connecting to the mongo database!!".toUpperCase());
    console.log(err);
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "/assets")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
const scriptSrcUrls = [
    "https://stackpath.bootstrapcdn.com",
    "https://kit.fontawesome.com",
    "https://cdnjs.cloudflare.com",
    "https://cdn.jsdelivr.net",
];
const styleSrcUrls = [
    "https://kit-free.fontawesome.com",
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/css/all.min.css",
    "https://stackpath.bootstrapcdn.com",
    "https://fonts.googleapis.com",
    "https://use.fontawesome.com",
];
const connectSrcUrls = [];
const fontSrcUrls = [
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/webfonts/fa-brands-400.woff2",
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/webfonts/fa-regular-400.woff2",
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/webfonts/fa-solid-900.woff2",
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.3.1/webfonts/fa-v4compatibility.woff2"
];
app.use(
    helmet.contentSecurityPolicy({
        directives: {
            defaultSrc: [],
            connectSrc: ["'self'", ...connectSrcUrls],
            scriptSrc: ["'unsafe-inline'", "'self'", ...scriptSrcUrls],
            styleSrc: ["'self'", "'unsafe-inline'", ...styleSrcUrls],
            workerSrc: ["'self'", "blob:"],
            childSrc: ["blob:"],
            objectSrc: [],
            imgSrc: [
                "'self'",
                "blob:",
                "data:",
                "https://res.cloudinary.com/vz5a2tt1/", //SHOULD MATCH YOUR CLOUDINARY ACCOUNT! 
                "https://images.unsplash.com",
            ],
            fontSrc: ["'self'", ...fontSrcUrls],
        },
    })
);
// app.use(mongoSanitize());

const store = new MongoStore({
    mongoUrl: dbUrl,
    secret: "thisshouldbeabettersecret",
    touchAfter: 24 * 60 * 60
});
store.on("error", function (e) {
    console.log("session store error".toUpperCase(), e);
})
const sessionConfig = {
    store,
    name: "sessionId",
    secret: "thisshouldbeabettersecret",
    resave: false,
    saveUninitialized: true,
    cookie: {
        // we should activate the secure part after deploy
        // secure : true,
        httpOnly: true,
        // writing expiration of the cookie in milisecond :
        expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
        maxAge: 1000 * 60 * 60 * 24 * 7
    }
}
app.use(session(sessionConfig));
app.use(flash());
app.use(passport.initialize())
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser())
passport.deserializeUser(User.deserializeUser())


// for using flash :
app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    return next();
});
// routers :
app.use("/campgrounds", campgroundRouter);
app.use("/campgrounds/:id/reviews", reviewRouter);
app.use("/", userRouter);



app.get("/", (req, res) => {
    const user = req.user;
    res.render("home.ejs", { user });
});

const mongooseErrorHandler = (err, req, res, next) => {
    if (err.name === "ValidationError") {
        console.log(err);
        return next(new ExpressError(`Mongoose Form Validation Failed`, 400));
    }
    else if (err.name === "CastError") {
        return next(new ExpressError(`This ID doesnt Exist`, 404));
    }
    return next(err);
}
app.use(mongooseErrorHandler);
app.all("*path", (req, res, next) => {
    throw new ExpressError(`Page (${req.path}) Not Found`, 404);
})
app.use((err, req, res, next) => {
    const { statusCode = 500, message = "SomeThing Went Wrong !" } = err;
    console.log(err)
    res.status(statusCode).render("error.ejs", { statusCode, message });
})
app.listen(5000, () => {
    console.log("Serving On Port 5000");
});