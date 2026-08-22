import { Review } from "./review.js";
import mongoose from "mongoose";
import { cloudinary } from "../cloudinary/index.js";
const Schema = mongoose.Schema;

const CampgroundSchema = new Schema({
    title:{
        type : String,
        required : true
    },
    price :{
        type:Number,
        required : true
    },
    description:{
        type:String,
        required : true
    },
    location : {
        type : String,
        required : true
    },
    images : [
        {
            url : String,
            filename : String
        }
    ],
    reviews : [{
        type : Schema.Types.ObjectId,
        ref : "Review"
    }],
    author :{
        type: Schema.Types.ObjectId,
        ref : "User"
    }
});
CampgroundSchema.post("findOneAndDelete",async (camp)=>{
    if(camp.reviews.length){
        // dont forget this syntax :
        await Review.deleteMany({_id : {$in :camp.reviews }});
    }
    for(let img of camp.images){
        cloudinary.uploader.destroy(img.filename)
    }
})
export default mongoose.model("Campground",CampgroundSchema);