import express from "express";
import {
  applyToJob,
  getApplicationsForCandidate,
  getApplicationsForEmployer,
  updateApplicationStatus,
} from "../controllers/applicationController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { uploadResume } from "../middleware/upload.js";

const router = express.Router();

router.post(
  "/jobs/:jobId/apply",
  protect,
  authorizeRoles("candidate"),
  (req, res, next) =>
    uploadResume(req, res, (err) =>
      err ? res.status(400).json({ message: err.message }) : next(),
    ),
  applyToJob,
);
router.get(
  "/candidate",
  protect,
  authorizeRoles("candidate"),
  getApplicationsForCandidate,
);
router.get(
  "/employer",
  protect,
  authorizeRoles("employer"),
  getApplicationsForEmployer,
);
router.put(
  "/:id/status",
  protect,
  authorizeRoles("employer"),
  updateApplicationStatus,
);

export default router;
