import express from "express";
import ExpressError from '../utils/ExpressError.js';
import { Review } from "../models/review.js";
import Campground from "../models/campground.js";
import {reviewSchema} from "../JoiSchemas.js";
import { validateReview,isLoggedIn,isReviewOwner } from "../middleware.js";
import reviews from "../controllers/reviews.js";
const router=express.Router({mergeParams:true});

router.post("/",isLoggedIn,validateReview, reviews.create);
router.delete("/:reviewID",isLoggedIn,isReviewOwner,reviews.delete);
export default router;