const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: {
      type: String,
      enum: ["ongoing", "completed", "upcoming"],
      required: true,
    },
    location: { type: String, required: true },
    mapUrl: { type: String }, // Google Maps URL for the location
    status: { type: String, default: "ongoing" },
    saleStatus: {
      type: String,
      enum: ["none", "on_sale", "sold"],
      default: "none",
    },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String },
    specifications: { type: String },
    coverImage: { type: String },
    logo: { type: String }, // Project logo image
    galleryImages: [{ type: String }],
    videos: [{ type: String }],
    brochure: { type: String },
    featured: { type: Boolean, default: false },
    completionYear: { type: String },
    area: { type: String },
    units: { type: Number },
  },
  { timestamps: true }
);

projectSchema.pre("save", function (next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }
  next();
});

module.exports = mongoose.model("Project", projectSchema);
