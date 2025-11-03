export const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const details = error.details.map((err) => err.message);
      return res.status(400).json({ 
        status: "error", 
        message: "Validation failed", 
        errors: details 
      });
    }

    next(); // ✅ pass control to controller if validation passed
  };
};
