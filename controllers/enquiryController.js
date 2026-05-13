const Enquiry = require("../models/Enquiry");

// POST /api/enquiries — public contact form submission
exports.createEnquiry = async (req, res) => {
  try {
    const { name, email, phone, message, projectInterest } = req.body;
    if (!name || !email || !phone)
      return res.status(400).json({ success: false, message: "Name, email, and phone are required" });

    const enquiry = new Enquiry({ name, email, phone, message, projectInterest });
    await enquiry.save();
    res.status(201).json({ success: true, message: "Enquiry submitted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/enquiries — view all enquiries (admin only — no auth, just internal use)
exports.getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, data: enquiries });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// PUT /api/enquiries/:id/status — update enquiry status
exports.updateStatus = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!enquiry)
      return res.status(404).json({ success: false, message: "Enquiry not found" });
    res.json({ success: true, data: enquiry });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/enquiries/:id
exports.deleteEnquiry = async (req, res) => {
  try {
    await Enquiry.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Enquiry deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
