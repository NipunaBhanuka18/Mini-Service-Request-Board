const express = require('express');
const router = express.Router();
const { loginUser } = require('../controllers/authController');
const { z } = require('zod');
const { validate } = require('../middleware/validationMiddleware');

const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

router.post('/login', validate(loginSchema), loginUser);

module.exports = router;
