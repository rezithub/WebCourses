import User from "../models/user.js";

const users = {
    registerForm(req, res) {
        if (req.user) {
            req.flash("error", "You Are Already Logged In");
            return res.redirect("/campgrounds");
        }
        res.render("users/register.ejs")
    },
    async register(req, res, next) {
        try {
            const { username, password, email } = req.body;
            const user = new User({ username, email });
            const newUser = await User.register(user, password);
            req.logIn(newUser, err => {
                if (err) {
                    return next(err);
                }
                req.flash("success", "Welcome To The YelpCamp");
                return res.redirect("/campgrounds");
            });

        } catch (e) {
            console.log("🔥 ارور ثبت‌نام: ", e.message);
            req.flash("error", e.message);
            return res.redirect("/register")
        }
    },
    loginForm(req, res) {
        if (req.user) {
            req.flash("error", "You Are Already Logged In");
            return res.redirect("/campgrounds");
        }
        res.render("users/login.ejs")
    },
    async login(req, res) {
        const { returnTo } = req.session;
        req.flash("success", "You Have Logged In Successfully!");
        if (returnTo) {
            delete req.session.returnTo;
            return res.redirect(returnTo);
        }
        return res.redirect("/campgrounds");
    },
    logout(req, res, next) {
        req.logOut(err => {
            if (err) {
                return next(err);
            }
            req.flash("success", "You Logged Out Successfully!")
            res.redirect("/campgrounds");
        });
    }
}

export default users;