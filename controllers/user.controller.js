exports.uploadFiles = (req, res) => {
    try {
        const profilePic = req.files.profilePic
        ? req.files.profilePic[0].path
        : null;

        const document = req.files.document
        ? req.files.document[0].path
        : null;

        res.status(200).json({
            message: "File uploaded successfully",
            profilePic,
            document
        });
    } catch(error) {
        res.status(500).json({
            message: error.message
        });
    }

};