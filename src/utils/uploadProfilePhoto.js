const cloudinary = require("../config/cloudinary");

const PHOTO_FOLDER = "devTinder/profile";

// One image per user: a new upload replaces the old one.
const uploadProfilePhoto = (buffer, userId) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: PHOTO_FOLDER,
        public_id: String(userId),
        overwrite: true,
        invalidate: true,
        resource_type: "image",
        // Cloudinary checks the real file content, not only the sent file type.
        allowed_formats: ["jpg", "png", "webp"],
        transformation: [{ width: 1080, height: 1080, crop: "limit" }],
      },
      (error, result) => (error ? reject(error) : resolve(result.secure_url))
    );
    stream.end(buffer);
  });

// Succeeds even if the user has no image on Cloudinary.
const deleteProfilePhoto = (userId) =>
  cloudinary.uploader.destroy(`${PHOTO_FOLDER}/${userId}`, {
    resource_type: "image",
    invalidate: true,
  });

// True if the link is this user's uploaded image, not an outside link.
const isUploadedPhoto = (photoUrl, userId) =>
  Boolean(photoUrl?.includes(`/${PHOTO_FOLDER}/${userId}.`));

module.exports = { uploadProfilePhoto, deleteProfilePhoto, isUploadedPhoto };
