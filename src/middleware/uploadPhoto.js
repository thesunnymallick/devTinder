const multer = require("multer");

const MAX_PHOTO_SIZE_KB = 150;
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_PHOTO_SIZE_KB * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED_TYPES.includes(file.mimetype)) {
      return cb(new Error("Only JPG, PNG and WEBP images are allowed"));
    }
    cb(null, true);
  },
}).single("photo");

const uploadPhoto = (req, res, next) => {
  upload(req, res, (error) => {
    if (!error) return next();

    let message = error.message;
    if (error.code === "LIMIT_FILE_SIZE") {
      message = `Photo must be smaller than ${MAX_PHOTO_SIZE_KB}KB`;
    } else if (error.code === "LIMIT_UNEXPECTED_FILE") {
      message = "Send one image in the 'photo' field";
    }
    res.status(400).json({
      data: {
        code: 400,
        success: false,
        message: "something went wrong",
        error: message,
      },
    });
  });
};

module.exports = { uploadPhoto };
