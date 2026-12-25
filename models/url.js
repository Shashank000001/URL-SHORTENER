const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema(
{
shortId: {
    type: String,
    required: true,
    unique: true,
},
redirectURL: {
     type: String,
    required: true,
},
visitHistory: [{ timestamp: { type: Number } }], 
createdBy: {//in createdBy=> i will you an id(who generated this url) which will ref to user
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
},
} , 
 { timestamps: true}
);

const URL = mongoose.model("url", urlSchema);
module.exports = URL;  