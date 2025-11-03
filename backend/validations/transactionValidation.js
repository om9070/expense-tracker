import Joi from "joi";

export const transactionSchema = Joi.object({
  type: Joi.string().valid("income", "expense").required(),
  amount: Joi.number().positive().required(),
  description: Joi.string().min(3).required(),
  category: Joi.string().required(),
  date: Joi.date().required(),
});
