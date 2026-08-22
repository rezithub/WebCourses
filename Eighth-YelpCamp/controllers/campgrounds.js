import Campground from "../models/campground.js";
import { cloudinary } from "../cloudinary/index.js";
const campgrounds = {
    async index(req, res) {
        const campgrounds = await Campground.find({});
        res.render("campgrounds/index.ejs", { campgrounds });
    },
    new(req, res) {
        res.render("campgrounds/new.ejs");
    },
    async create(req, res) {
        const NewCampGround = new Campground(req.body.campground);
        NewCampGround.author = req.user;
        for(let img of req.files){
            NewCampGround.images.push({url : img.path,filename : img.filename});
        }
        await NewCampGround.save();
        req.flash("success", "Successfully Made a New CampGround!");
        res.redirect(`/campgrounds/${NewCampGround.id}`);
    },
    async update(req, res) {
        const { id } = req.params;
        const theCampground=await Campground.findByIdAndUpdate(id, req.body.campground);
        for(let img of req.files){
            theCampground.images.push({url : img.path,filename : img.filename});
        }
        await theCampground.save()
        req.flash("success", "Successfully Updated The CampGround!");
        res.redirect(`/campgrounds/${id}`);
    },
    async delete(req, res) {
        const { id } = req.params;
        await Campground.findByIdAndDelete(id);
        req.flash("success", "Deleted The CampGround Successfully");
        res.redirect("/campgrounds");
    },
    async show(req, res) {
        const { id } = req.params;
        const theCampground = await Campground.findById(id);
        if (!theCampground) {
            req.flash("error", "This CampGround Has Been Deleted !");
            return res.redirect("/campgrounds");
        }

        const campground = await (await theCampground.populate(
            {
                path: "reviews",
                populate: {
                    path: "author",
                }
            }
        )).populate("author");

        res.render("campgrounds/show.ejs", { campground });
    },
    async edit(req, res) {
        const { id } = req.params;
        const campground = await Campground.findById(id);
        if (!campground) {
            req.flash("error", "This CampGround Has Been Deleted !");
            return res.redirect("/campgrounds");
        }
        res.render("campgrounds/edit.ejs", { campground })
    },
    async deleteImage(req,res){
        const {id,imageId}=req.params;
        const campground = await Campground.findById(id);
        let theImage=null;
        campground.images=campground.images.filter(img=>{
            img.id===imageId ? theImage=img : "";
            return img.id!==imageId;
        });
        await campground.save();
        cloudinary.uploader.destroy(theImage.filename)
        req.flash("success","The Image Deleted Successfully");
        res.redirect(`/campgrounds/${id}`);
    }
}
export default campgrounds;