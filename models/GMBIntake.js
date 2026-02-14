import mongoose from "mongoose";
import toJSON from "./plugins/toJSON";

// GMB INTAKE SCHEMA stores Google My Business reinstatement requests
// from the homepage contact form (GMBIntakeFormPro component)
const gmbIntakeSchema = mongoose.Schema(
  {
    // Contact Information
    firstName: {
      type: String,
      trim: true,
      required: true,
    },
    lastName: {
      type: String,
      trim: true,
      required: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      required: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    urgency: {
      type: String,
      enum: ["standard", "priority", "emergency"],
      default: "standard",
    },
    // Business Information
    businessName: {
      type: String,
      trim: true,
      required: true,
    },
    businessWebsite: {
      type: String,
      trim: true,
    },
    businessAddress: {
      type: String,
      trim: true,
      required: true,
    },
    businessType: {
      type: String,
      enum: ["storefront", "service-area"],
      default: "storefront",
    },
    // Suspension Details
    dateSuspended: {
      type: Date,
    },
    caseId: {
      type: String,
      trim: true,
    },
    previousAppeal: {
      type: String,
      trim: true,
    },
    // Documentation Checklist
    hasBusinessRegistration: {
      type: Boolean,
      default: false,
    },
    hasUtilityBill: {
      type: Boolean,
      default: false,
    },
    hasTaxDocuments: {
      type: Boolean,
      default: false,
    },
    hasSignagePhotos: {
      type: Boolean,
      default: false,
    },
    // Status tracking
    status: {
      type: String,
      enum: ["new", "reviewed", "contacted", "invoiced", "in_progress", "completed"],
      default: "new",
    },
    // Notes for internal use
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

// Virtual for full name
gmbIntakeSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});

// Index for faster queries
gmbIntakeSchema.index({ email: 1 });
gmbIntakeSchema.index({ status: 1 });
gmbIntakeSchema.index({ createdAt: -1 });

// add plugin that converts mongoose to json
gmbIntakeSchema.plugin(toJSON);

export default mongoose.models.GMBIntake || mongoose.model("GMBIntake", gmbIntakeSchema);

