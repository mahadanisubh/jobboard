# Job Board Backend

Simple job board backend built with Node.js, Express and MongoDB.

## Setup

1. Copy `.env.example` to `.env` and fill values.
2. Install dependencies: `npm install` (run inside `backend` folder).
3. Start server: `npm run dev` for development.

## Routes

- POST /api/auth/register - register (role: 'employer' or 'candidate')
- POST /api/auth/login - login
- GET /api/auth/profile - get profile (protected)
- PUT /api/auth/profile - update profile (protected)

- GET /api/jobs - list jobs (supports `q`, `location`, `page`, `limit` query params)
- GET /api/jobs/featured - featured jobs
- POST /api/jobs - create job (employer only)
- GET /api/jobs/:id - job details
- PUT /api/jobs/:id - update job (employer only)
- DELETE /api/jobs/:id - delete job (employer only)

- POST /api/applications/jobs/:jobId/apply - apply for job (candidate only); form field `resume` for file upload
- GET /api/applications/candidate - list your applications
- GET /api/applications/employer - list applications for your jobs
- PUT /api/applications/:id/status - update application status (employer only)

- GET /api/users/employer/jobs - list your jobs
- GET /api/users/candidate/applications - list candidate applications

Files uploaded by candidates are served from `/uploads/resumes`.
