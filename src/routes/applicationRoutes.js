const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getAllApplications,
  getMyApplications,
  getApplicationById,
  updateApplicationStatus,
  withdrawApplication,
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middlewares/authMiddleware');

// Applicant routes
router.post('/', protect, authorize('applicant'), applyForJob);
router.get('/my', protect, authorize('applicant'), getMyApplications);
router.put('/:id/withdraw', protect, authorize('applicant'), withdrawApplication);

// Recruiter/Admin routes
router.get('/', protect, authorize('admin', 'recruiter'), getAllApplications);
router.get('/:id', protect, authorize('admin', 'recruiter'), getApplicationById);
router.put('/:id/status', protect, authorize('admin', 'recruiter'), updateApplicationStatus);

module.exports = router;