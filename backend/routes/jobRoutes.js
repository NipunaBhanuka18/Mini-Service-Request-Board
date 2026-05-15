const express = require('express');
const router = express.Router();
const { getJobs, getJobById, createJob, updateJobStatus, deleteJob } = require('../controllers/jobController');
const { protect } = require('../middleware/authMiddleware');
const { validate } = require('../middleware/validationMiddleware');
const { z } = require('zod');

const jobSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  category: z.enum(["Plumbing", "Electrical", "Painting", "Joinery"], {
    errorMap: () => ({ message: "Category must be Plumbing, Electrical, Painting, or Joinery" })
  }),
  location: z.string().min(1, "Location is required"),
  contactName: z.string().min(1, "Contact name is required"),
  contactEmail: z.string().email("Invalid email format"),
  status: z.enum(["Open", "In Progress", "Closed"]).optional(),
});

const statusSchema = z.object({
  status: z.enum(["Open", "In Progress", "Closed"], {
    errorMap: () => ({ message: "Status must be Open, In Progress, or Closed" })
  }),
});

router.route('/')
  .get(getJobs)
  .post(protect, validate(jobSchema), createJob);

router.route('/:id')
  .get(getJobById)
  .patch(protect, validate(statusSchema), updateJobStatus)
  .delete(protect, deleteJob);

module.exports = router;
