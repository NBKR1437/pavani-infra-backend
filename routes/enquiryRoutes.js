const express = require("express");
const router = express.Router();
const {
  createEnquiry,
  getAllEnquiries,
  updateStatus,
  deleteEnquiry,
} = require("../controllers/enquiryController");

router.post("/", createEnquiry);
router.get("/", getAllEnquiries);
router.put("/:id/status", updateStatus);
router.delete("/:id", deleteEnquiry);

module.exports = router;
