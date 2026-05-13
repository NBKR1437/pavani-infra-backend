const express = require("express");
const router = express.Router();
const {
  getAllProjects, getProjectBySlug, getProjectById,
  createProject, updateProject, deleteProject,
  uploadCover, uploadLogo, uploadGallery, deleteGalleryImage, uploadVideo, uploadBrochure,
} = require("../controllers/projectController");
const { upload, uploadPdf } = require("../config/cloudinary");

router.get("/", getAllProjects);
router.get("/id/:id", getProjectById);

router.post("/:id/upload-cover", upload.single("image"), uploadCover);
router.post("/:id/upload-logo", upload.single("image"), uploadLogo);
router.post("/:id/upload-gallery", upload.array("images", 20), uploadGallery);
router.post("/:id/delete-gallery-image", deleteGalleryImage);
router.post("/:id/upload-video", upload.single("video"), uploadVideo);
router.post("/:id/upload-brochure", uploadPdf.single("pdf"), uploadBrochure);

router.post("/", createProject);
router.put("/:id", updateProject);
router.delete("/:id", deleteProject);

router.get("/:slug", getProjectBySlug);

module.exports = router;
