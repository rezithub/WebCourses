import mongoose, { Schema } from "mongoose";
import campground from "./campground.js";

const reviewSchema = new Schema({
    body:{
        type: String
    },
    rating:{
        type:Number
    },
    author : {
        type : Schema.Types.ObjectId,
        ref : "User"
    }
});
const Review= mongoose.model("Review",reviewSchema);
export {Review};