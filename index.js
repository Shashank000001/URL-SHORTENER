const express = require("express");

const path = require("path");
const cookieParser = require('cookie-parser')
const URL = require("./models/url");
const { restrictToLoggedinUserOnly , checkAuth} =require('./middlewares/auth')
const {connectToMongoDB} = require("./connect");

const { handleRedirectingUrl } = require("./controllers/url");
const staticRoute = require("./routes/staticRouter");
const urlRoute = require("./routes/url");
const userRoute = require('./routes/user');


const app = express();
const PORT = 8001;

connectToMongoDB("mongodb://localhost:27017/short-url").then(()=> console.log("MongoDB connected"));

app.set("view engine", "ejs");
app.set("views",path.resolve("./views"));

app.use(cookieParser());
app.use(express.json()); // to parse the json data
app.use(express.urlencoded({ extended: false})); //to parse the form data

app.use("/user", userRoute);
app.use ("/url", restrictToLoggedinUserOnly, urlRoute);
app.use("/",checkAuth , staticRoute);
app.get("/url/:shortId", handleRedirectingUrl);
// app.get("/test",async(req, res) =>{
//     const allUrls = await URL.find({});
//     return res.render("home", {
//         urls: allUrls,
//     });
// })

app.listen(PORT, ()=> console.log(`Server Started at PORT ${PORT}`)); 