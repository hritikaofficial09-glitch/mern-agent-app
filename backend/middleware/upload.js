const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const fileFilter = (_, file, cb) => {
  if (!file.originalname.match(/\.(csv|xlsx|xls)$/)) {
    return cb(new Error("Invalid file"), false);
  }
  cb(null, true);
};

module.exports = multer({ storage, fileFilter });