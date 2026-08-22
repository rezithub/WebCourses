import mongoose from "mongoose";
import Campground from "../models/campground.js";
import cities from "./cities.js";
import { descriptors, places } from './seedHelpers.js';
mongoose.connect('mongodb://127.0.0.1:27017/yelp-camp').then(() => {
    console.log("connected to the mongo database successfully!!".toUpperCase());
}).catch((err) => {
    console.log("an error occured while connecting to the mongo database!!".toUpperCase());
    console.log(err);
})
const sample = (array) => array[Math.floor(Math.random() * array.length)];
const seedDB = async () => {
    await Campground.deleteMany({});
    for (let i = 0; i < 50; i++) {
        const random1000 = Math.floor(Math.random() * 1000);
        const price = Math.floor(Math.random() * 20)+10;
        const newCampground = new Campground({
            location: `${cities[random1000].city}, ${cities[random1000].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            images: [{url : `/imgs/1 (${i + 1}).jpg`,filename:"local Image"}],
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam veritatis sed minus odit fugit possimus saepe nam quas. Repellat voluptates labore beatae, maxime quisquam molestias totam fugit dignissimos excepturi minus.",
            price,
            author : "6a82fe1645ba181e01cde7bc"
        });
        await newCampground.save();
    }
    console.log("database has been seeded Successfully!");
}
seedDB().then(() => {
    mongoose.disconnect().then(() => {
        console.log("database disconnected successfully".toUpperCase());
    }).catch(err => {
        console.log("error while disconnecting from the database".toUpperCase(), err);
    })
})
