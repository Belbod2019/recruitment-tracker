const Job = require('../models/Job');
const asyncHandler = require('../utils/asyncHandler');

// @desc    Create a new job
// @route   POST /api/jobs
// @access  Private (Admin, Recruiter)
const createJob = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    company,
    location,
    jobType,
    experienceLevel,
    salary,
    skills,
    deadline,
  } = req.body;

  const job = await Job.create({
    title,
    description,
    company,
    location,
    jobType,
    experienceLevel,
    salary,
    skills,
    deadline,
    postedBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    message: 'Job created successfully',
    data: job,
  });
});

// @desc    Get all open jobs
// @route   GET /api/jobs
// @access  Public
const getAllJobs = asyncHandler(async (req, res) => {
  const filter = { status: 'open' };

  if (req.query.jobType) filter.jobType = req.query.jobType;
  if (req.query.location) filter.location = req.query.location;
  if (req.query.experienceLevel) filter.experienceLevel = req.query.experienceLevel;

  const jobs = await Job.find(filter)
    .populate('postedBy', 'fullName email')
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: jobs.length,
    data: jobs,
  });
});

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate(
    'postedBy',
    'fullName email'
  );

  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  res.status(200).json({
    success: true,
    data: job,
  });
});

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Private (Admin, Recruiter)
const updateJob = asyncHandler(async (req, res) => {
  let job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  if (
    job.postedBy.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    res.status(403);
    throw new Error('Not authorized to update this job');
  }

  job = await Job.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    message: 'Job updated successfully',
    data: job,
  });
});

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Private (Admin, Recruiter)
const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  if (
    job.postedBy.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    res.status(403);
    throw new Error('Not authorized to delete this job');
  }

  await job.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Job deleted successfully',
  });
});

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
};