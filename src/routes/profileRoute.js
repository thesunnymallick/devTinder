const express=require("express");
const { viewProfileController, updateProfileController, uploadPhotoController, removePhotoController } = require("../controllers/profileController");
const {userAuth} =require("../middleware/auth")
const { uploadPhoto } = require("../middleware/uploadPhoto");

const profileRoute=express.Router();

profileRoute.get("/view",  userAuth, viewProfileController);
profileRoute.patch("/edit", userAuth, updateProfileController)
profileRoute.post("/photo", userAuth, uploadPhoto, uploadPhotoController);
profileRoute.delete("/photo", userAuth, removePhotoController);


module.exports=profileRoute