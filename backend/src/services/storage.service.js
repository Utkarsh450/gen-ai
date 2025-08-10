const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL
});

async function uploadFile(file, filename) {
    const response = await imagekit.upload({
        file: file, // can be base64 string, file path, or Buffer
        fileName: filename,
        folder: "Caption-generator"
    });
    return response;
}

module.exports = uploadFile;
