const Application = require('../models/Application');
const Job = require('../models/Job');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private (Applicant only)
const applyForJob = asyncHandler(async (req, res) => {
  const { jobId, coverLetter, resumeUrl } = req.body;

  const job = await Job.findById(jobId);
  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  if (job.status !== 'open') {
    res.status(400);
    throw new Error('This job is no longer accepting applications');
  }

  if (new Date() > new Date(job.deadline)) {
    res.status(400);
    throw new Error('Application deadline has passed');
  }

  const alreadyApplied = await Application.findOne({
    job: jobId,
    applicant: req.user._id,
  });

  if (alreadyApplied) {
    res.status(400);
    throw new Error('You have already applied for this job');
  }

  const application = await Application.create({
    job: jobId,
    applicant: req.user._id,
    coverLetter,
    resumeUrl,
  });

  await application.populate('job', 'title company location');
  await application.populate('applicant', 'fullName email');

  res.status(201).json({
    success: true,
    message: 'Application submitted successfully',
    data: application,
  });
});

// @desc    Get all applications
// @route   GET /api/applications
// @access  Private (Admin, Recruiter)
const getAllApplications = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.jobId) filter.job = req.query.jobId;
  if (req.query.status) filter.status = req.query.status;

  const applications = await Application.find(filter)
    .populate('job', 'title company location')
    .populate('applicant', 'fullName email phone')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: applications.length,
    data: applications,
  });
});

// @desc    Get my applications
// @route   GET /api/applications/my
// @access  Private (Applicant)
const getMyApplications = asyncHandler(async (req, res) => {
  const applications = await Application.find({ applicant: req.user._id })
    .populate('job', 'title company location jobType status')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: applications.length,
    data: applications,
  });
});

// @desc    Get single application
// @route   GET /api/applications/:id
// @access  Private (Admin, Recruiter)
const getApplicationById = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id)
    .populate('job', 'title company location jobType')
    .populate('applicant', 'fullName email phone');

  if (!application) {
    res.status(404);
    throw new Error('Application not found');
  }

  res.status(200).json({
    success: true,
    data: application,
  });
});

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private (Admin, Recruiter)
const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;

  const application = await Application.findById(req.params.id);
  if (!application) {
    res.status(404);
    throw new Error('Application not found');
  }

  application.status = status || application.status;
  application.notes = notes || application.notes;
  await application.save();

  await application.populate('job', 'title company');
  await application.populate('applicant', 'fullName email');

  res.status(200).json({
    success: true,
    message: 'Application status updated successfully',
    data: application,
  });
});

// @desc    Withdraw an application
// @route   PUT /api/applications/:id/withdraw
// @access  Private (Applicant)
const withdrawApplication = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);

  if (!application) {
    res.status(404);
    throw new Error('Application not found');
  }

  if (application.applicant.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to withdraw this application');
  }

  if (['rejected', 'offered', 'withdrawn'].includes(application.status)) {
    res.status(400);
    throw new Error(`Cannot withdraw an application that is already ${application.status}`);
  }

  application.status = 'withdrawn';
  await application.save();

  res.status(200).json({
    success: true,
    message: 'Application withdrawn successfully',
    data: application,
  });
});

module.exports = {
  applyForJob,
  getAllApplications,
  getMyApplications,
  getApplicationById,
  updateApplicationStatus,
  withdrawApplication,
};