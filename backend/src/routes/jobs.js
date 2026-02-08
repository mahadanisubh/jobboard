import express from 'express';
import { createJob, getJobs, getJobById, updateJob, deleteJob, getFeatured } from '../controllers/jobController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getJobs);
router.get('/featured', getFeatured);
router.post('/', protect, authorizeRoles('employer'), createJob);
router.get('/:id', getJobById);
router.put('/:id', protect, authorizeRoles('employer'), updateJob);
router.delete('/:id', protect, authorizeRoles('employer'), deleteJob);

export default router;