const express = require("express");
const router = express.Router();
const multer = require("multer");
const uploadFile = require("../services/storage.service");
const generateCaption = require("../services/ai.service")
const { v4: uuidv4 } = require("uuid");
const upload = multer({ storage: multer.memoryStorage() });

router.post("/caption",upload.single("image"), async(req, res)=>{
    const file = req.file.buffer;
    const base64file = Buffer.from(file).toString("base64")
    const uploadedFile = await uploadFile(file, `${uuidv4()}`)
    // console.log(file);
    const captions = await generateCaption(base64file);
    console.log(captions);
      res.json({
      success: true,
      caption: captions
    });
    
    
})

module.exports = router;