const express = require("express");
const upload = require("../middlewares/upload.middleware");
const {uploadFiles} = require("../controllers/user.controller");

const router = express.Router();

router.post(
    "/upload/:userId",
    upload.fields([
        { name: "profilePic", maxCount: 1},
        { name: "document", maxCount: 1}
    ]),
    uploadFiles
);

module.exports = router;