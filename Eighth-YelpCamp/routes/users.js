import express from "express";
import User from "../models/user.js";
import passport from "passport";
import { isLoggedIn } from "../middleware.js";
import users from "../controllers/users.js";
const router = express.Router({ mergeParams: true });

router.route("/register")
    .get(users.registerForm)
    .post(users.register);

router.route("/login")
.get( users.loginForm)
// now we will use passport middleware for login :
.post(
    passport.authenticate("local", { failureFlash: true, failureRedirect: "/login",keepSessionInfo: true }),
    users.login);

router.get("/logout",isLoggedIn,users.logout);

export default router;