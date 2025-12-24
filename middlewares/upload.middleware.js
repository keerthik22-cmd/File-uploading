const multer = require("multer");
const path = require("path");
const fs = require("fs");

//Disk storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const userId = req.params.userId;

        if(!userId){
            return cb(new Error("User ID is required"));
        }
        let folder = "";

        if(file.fieldname === "profilePic"){
            folder = `uploads/profiles/user-${userId}`;
        } else if (file.fieldname === "document"){
            folder = `uploads/documents/user-${userId}`;
        }

        fs.mkdirSync(folder, { recursive: true});
        cb(null, folder);
    },

    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        const fileName = `${file.fieldname}-${Date.now()}${ext}`;
        cb(null, fileName);
    }
});

//File validation
const fileFilter = (req, file, cb) => {
    if(file.fieldname === "profilePic") {
        if(!file.mimetype.startsWith("image/")) {
            return cb(new Error("Only images allowed for profile picture"), false);
        }
    }

    if (file.fieldname === "document") {
        const allowedDocs = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxml formats-officedocument.wordprocessingml.doument"
        ];
        if (!allowedDocs.includes(file.mimetype)){
            return cb(new Error("Only PDF or DOC files allowed"), false);
        }
    }

    cb(null, true);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 10*1024*1024
    }
});

module.exports = upload;