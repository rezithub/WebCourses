import express from "express";
import ExpressError from '../utils/ExpressError.js';
import Campground from "../models/campground.js";
import { campgroundSchema } from "../JoiSchemas.js";
import flash from "connect-flash";
import { isLoggedIn,isCampgroundOwner,validateCampground } from "../middleware.js";
import campgrounds from "../controllers/campgrounds.js";
import multer from "multer";
import {storage} from "../cloudinary/index.js"
const router = express.Router({ mergeParams: true });
const upload=multer({storage})

router.route("/")
    .get(campgrounds.index)
    .post(isLoggedIn,upload.array("image"),validateCampground, campgrounds.create);
router.get("/new",isLoggedIn, campgrounds.new);
router.route("/:id")
    .get(campgrounds.show)
    .put(isLoggedIn,isCampgroundOwner,upload.array("image"),validateCampground,campgrounds.update)
    .delete(isLoggedIn,isCampgroundOwner, campgrounds.delete);


router.get("/:id/edit",isLoggedIn,isCampgroundOwner, campgrounds.edit);
router.delete("/:id/images/:imageId",isLoggedIn,isCampgroundOwner,campgrounds.deleteImage)


export default router;