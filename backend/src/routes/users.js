import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getEmployerJobs, getCandidateApplications } from '../controllers/userController.js';

const router = express.Router();

router.get('/employer/jobs', protect, getEmployerJobs);
router.get('/candidate/applications', protect, getCandidateApplications);

export default router;