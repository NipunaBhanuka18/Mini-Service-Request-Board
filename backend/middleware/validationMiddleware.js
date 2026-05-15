const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (err) {
    const firstError = err.errors[0].message;
    return res.status(400).json({ error: firstError });
  }
};

module.exports = { validate };
