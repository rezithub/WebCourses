import Campground from "./models/campground.js";
import { campgroundSchema,reviewSchema } from "./JoiSchemas.js";
import ExpressError from "./utils/ExpressError.js";
import { Review } from "./models/review.js";
const isLoggedIn=(req,res,next)=>{
    if(req.isAuthenticated()){
        return next();
    }
    req.session.returnTo=req.originalUrl;
    req.flash("error","Login/Register First Please")
    return res.redirect("/login");
}
const isCampgroundOwner =async (req,res,next)=>{
    const {id}=req.params;
    const campground = await Campground.findById(id);
    if(campground.author.equals(req.user.id)){
        return next();
    }
    return res.redirect(`/campgrounds/${id}`);
}
const isReviewOwner =async (req,res,next)=>{
    const {reviewID,id}=req.params;
    const review = (await Review.findById(reviewID));
    if(review.author.equals(req.user.id)){
        return next();
    }
    return res.redirect(`/campgrounds/${id}`);
}
const validateCampground = (req, res, next) => {
    // a joy schema for validation : (this is different from mongoose schema)
    const { error } = campgroundSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(d => d.message).join(', ');
        throw new ExpressError(msg, 400);
    }
    return next();
}
const validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
        const msg = error.details.map(d => d.message).join(', ');
        throw new ExpressError(msg, 400);
    }
    return next();
}
export {isLoggedIn,isCampgroundOwner,isReviewOwner,validateCampground,validateReview};