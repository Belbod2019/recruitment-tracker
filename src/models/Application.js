const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job', // Links to the Job being applied for
      required: [true, 'Job is required'],
    },
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Links to the User who applied
      required: [true, 'Applicant is required'],
    },
    coverLetter: {
      type: String,
      required: [true, 'Cover letter is required'],
    },
    resumeUrl: {
      type: String,
      required: [true, 'Resume URL is required'],
    },
    status: {
      type: String,
      enum: [
        'pending',    // Just applied, waiting for review
        'reviewing',  // Recruiter is reviewing
        'shortlisted',// Moved to next stage
        'interview',  // Invited for interview
        'offered',    // Job offer sent
        'rejected',   // Application rejected
        'withdrawn',  // Applicant withdrew application
      ],
      default: 'pending',
    },
    notes: {
      type: String, // Internal recruiter notes about the applicant
    },
  },
  {
    timestamps: true,
  }
);

// 🚫 Prevent same applicant from applying to same job twice
ApplicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model('Application', ApplicationSchema);