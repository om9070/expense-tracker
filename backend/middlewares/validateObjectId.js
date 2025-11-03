import mongoose from "mongoose";

export const validateObjectId = (req, res, next) => {
  const _id = req.params.id;

  if (!_id) {
    return res.status(400).json({
      success: false,
      message: "ID is required",
    });
  }

  if (!mongoose.Types.ObjectId.isValid(_id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid MongoDB ObjectId",
    });
  }

  next();
};
