const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Separate storage for images/videos
const mediaStorage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    if (file.mimetype.startsWith("video/")) {
      return { folder: "pavani-infra/videos", resource_type: "video" };
    }
    return { folder: "pavani-infra/images", resource_type: "image" };
  },
});

// Separate storage for PDFs using raw
const pdfStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "pavani-infra/brochures",
    resource_type: "raw",
    format: "pdf",
  },
});

const upload = multer({ storage: mediaStorage });
const uploadPdf = multer({ storage: pdfStorage });

module.exports = { cloudinary, upload, uploadPdf };
