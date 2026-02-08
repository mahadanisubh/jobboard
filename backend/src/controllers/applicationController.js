import Application from "../models/Application.js";
import Job from "../models/Job.js";
import cloudinary from "../../config/cloudinary.js";
import path from "path";


export const applyToJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId).populate("employer");
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if already applied
    const existing = await Application.findOne({
      job: job._id,
      candidate: req.user._id,
    });

    if (existing) {
      return res.status(400).json({ message: "Already applied" });
    }

    let resumeUrl = req.body.resumeUrl || "";

    // Upload resume to Cloudinary if file exists
    if (req.file) {
      const uploadResult = await cloudinary.uploader.upload(
        req.file.path,
        {
          folder: "uploads/resumes",
          resource_type: "raw", // IMPORTANT for pdf/doc
        }
      );

      resumeUrl = uploadResult.secure_url;
    }

    const application = await Application.create({
      job: job._id,
      candidate: req.user._id,
      coverLetter: req.body.coverLetter,
      resumeUrl,
    });

    res.status(201).json(application);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getApplicationsForCandidate = async (req, res) => {
  try {
    const apps = await Application.find({ candidate: req.user._id }).populate(
      "job",
    );
    res.json(apps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getApplicationsForEmployer = async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user._id }).select("_id");
    const jobIds = jobs.map((j) => j._id);
    const apps = await Application.find({ job: { $in: jobIds } }).populate(
      "candidate",
      "name email",
    );
    res.json(apps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateApplicationStatus = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id).populate('job').populate('candidate');
    if (!app) return res.status(404).json({ message: 'Application not found' });
    // only employer of the job can update
    if (app.job.employer.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Not allowed' });
    app.status = req.body.status;
    await app.save();
    // Notifications disabled by preference
    res.json(app);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
