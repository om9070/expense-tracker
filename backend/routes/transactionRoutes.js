import express from "express";
import {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
} from "../controllers/transactionController.js";
import { validate } from "../middlewares/validate.js";
import { transactionSchema } from "../validations/transactionValidation.js";
import { validateObjectId } from "../middlewares/validateObjectId.js";

const router = express.Router();

router.route("/")
  .get(getTransactions)
  .post(validate(transactionSchema) ,createTransaction);

router.route("/:id")
  .put(validateObjectId,validate(transactionSchema),updateTransaction)
  .delete(validateObjectId,deleteTransaction);

export default router;
