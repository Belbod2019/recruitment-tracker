const express = require('express');
const router = express.Router();
const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob,
} = require('../controllers/jobController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// Public routes
router.get('/', getAllJobs);
router.get('/:id', getJobById);

// Protected routes — must be logged in + correct role
router.post('/', protect, authorize('admin', 'recruiter'), createJob);
router.put('/:id', protect, authorize('admin', 'recruiter'), updateJob);
router.delete('/:id', protect, authorize('admin', 'recruiter'), deleteJob);

module.exports = router;