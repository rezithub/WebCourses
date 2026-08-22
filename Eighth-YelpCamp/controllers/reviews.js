import {Review} from "../models/review.js";
import Campground from "../models/campground.js";
const reviews = {
    async create(req, res) {
        const { id } = req.params;
        const theOpinion = new Review(req.body.review);
        theOpinion.author = req.user.id;
        const theCamp = await Campground.findById(id);
        theCamp.reviews.push(theOpinion);
        await theOpinion.save();
        await theCamp.save();
        req.flash("success", "Created New Review Successfully");
        res.redirect(`/campgrounds/${id}`);
    },
    async delete(req, res) {
        const { reviewID, id } = req.params
        // we can delete with a condition with $pull , now it will delete the review with the `id` ID
        await Campground.findByIdAndUpdate(id, { $pull: { reviews: reviewID } })
        await Review.findByIdAndDelete(reviewID);
        req.flash("success", "Deleted The Review Successfully");
        res.redirect(`/campgrounds/${id}`);
    }
}

export default reviews;