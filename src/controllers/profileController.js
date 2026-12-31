const User = require("../model/user");
const { updateProfileValidate } = require("../utils/validation");
const {
  uploadProfilePhoto,
  deleteProfilePhoto,
  isUploadedPhoto,
} = require("../utils/uploadProfilePhoto");

const viewProfileController = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      throw new Error("User not found");
    }
    const { password, ...profile } = user.toObject();
    res.status(200).json({
      data: {
        code: 200,
        success: true,
        message: "user featch successfully",
        user: profile,
      },
    });
  } catch (error) {
    res.status(400).json({
      data: {
        code: 400,
        success: false,
        message: "something went wrong",
        error: error.message,
      },
    });
  }
};

const updateProfileController = async (req, res) => {
  try {
    if (!updateProfileValidate(req)) {
      throw new Error("profile update validations failed");
    }
    const { firstName, lastName, photoUrl, skills, bio, age, gender } =
      req.body;

    const updateUser = await User.findByIdAndUpdate(
      { _id: req.user?.id },
      {
        firstName,
        lastName,
        photoUrl,
        skills,
        bio,
        age,
        gender,
      
      },
      {runValidators: true, returnDocument: 'after'}
    ).select("-password");

    // The photo link was cleared or replaced, so the uploaded image is unused.
    if (
      photoUrl !== undefined &&
      isUploadedPhoto(req.user.photoUrl, req.user._id) &&
      !isUploadedPhoto(photoUrl, req.user._id)
    ) {
      try {
        await deleteProfilePhoto(req.user._id);
      } catch (error) {
        // The profile is already saved, so don't fail the request.
        console.log("cloudinary photo delete failed!", error.message);
      }
    }

    res.status(200).json({
      data: {
        code: 200,
        success: true,
        message: "profile update successfuly",
        user:updateUser
      },
    });
  } catch (error) {
    res.status(400).json({
      data: {
        code: 400,
        success: false,
        message: "something went wrong",
        error: error.message,
      },
    });
  }
};

const uploadPhotoController = async (req, res) => {
  try {
    if (!req.file) {
      throw new Error("Send one image in the 'photo' field");
    }
    const photoUrl = await uploadProfilePhoto(req.file.buffer, req.user._id);

    const updateUser = await User.findByIdAndUpdate(
      req.user._id,
      { photoUrl },
      { runValidators: true, returnDocument: "after" }
    ).select("-password");

    res.status(200).json({
      data: {
        code: 200,
        success: true,
        message: "profile photo upload successfully",
        user: updateUser,
      },
    });
  } catch (error) {
    res.status(400).json({
      data: {
        code: 400,
        success: false,
        message: "something went wrong",
        error: error.message,
      },
    });
  }
};

const removePhotoController = async (req, res) => {
  try {
    // Delete from Cloudinary first: if it fails, the user can try again.
    await deleteProfilePhoto(req.user._id);

    const updateUser = await User.findByIdAndUpdate(
      req.user._id,
      { $unset: { photoUrl: 1 } },
      { returnDocument: "after" }
    ).select("-password");

    res.status(200).json({
      data: {
        code: 200,
        success: true,
        message: "profile photo remove successfully",
        user: updateUser,
      },
    });
  } catch (error) {
    res.status(400).json({
      data: {
        code: 400,
        success: false,
        message: "something went wrong",
        error: error.message,
      },
    });
  }
};

module.exports = {
  viewProfileController,
  updateProfileController,
  uploadPhotoController,
  removePhotoController,
};
