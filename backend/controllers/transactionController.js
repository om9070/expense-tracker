import Transaction from "../models/Transaction.js";
import { transactionSchema } from "../validations/transactionValidation.js";

// @desc    Create a transaction
export const createTransaction = async (req, res, next) => {
  try {
    const { error, value } = transactionSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const transaction = await Transaction.create(value);
    res.status(201).json(transaction);
  } catch (err) {
    next(err);
  }
};

// @desc    Get all transactions with optional filters
export const getTransactions = async (req, res, next) => {
  try {
    const {
      type,
      category,
      startDate,
      endDate,
      page = 1,
      limit = 10,
    } = req.query;

    // Convert pagination to numbers
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    // --- 1️⃣ Build the match filter ---
    const match = {};
    if (type) match.type = type;
    if (category) match.category = category;
    if (startDate || endDate) {
      match.date = {};
      if (startDate) match.date.$gte = new Date(startDate);
      if (endDate) match.date.$lte = new Date(endDate);
    }

    // --- 2️⃣ Aggregation pipeline ---
    const result = await Transaction.aggregate([
      { $match: match },

      // Sort newest first
      { $sort: { date: -1 } },

      {
        $facet: {
          // Paginated transactions
          data: [{ $skip: skip }, { $limit: limitNum }],

          // Total count for pagination
          totalCount: [{ $count: "count" }],

          // Summary totals (income, expense)
          summary: [
            {
              $group: {
                _id: "$type",
                total: { $sum: "$amount" },
              },
            },
          ],
        },
      },
    ]);

    // --- 3️⃣ Extract data cleanly ---
    const transactions = result[0].data || [];
    const totalCount = result[0].totalCount[0]?.count || 0;


    // Compute totals from summary
    let totalIncome = 0;
    let totalExpense = 0;

    if (result.length > 0 && result[0].summary) {
      result[0].summary.map((item) => {
        if (item._id === "income") totalIncome = item.total;
        if (item._id === "expense") totalExpense = item.total;
      });
    }

    const totalAmount = totalIncome - totalExpense;

    // --- 4️⃣ Send final response ---
    res.status(200).json({
      ok: true,
      message: "Transactions fetched successfully.",
      data: transactions,
      pagination: {
        totalCount,
        currentPage: pageNum,
        totalPages: Math.ceil(totalCount / limitNum),
      },
      summary: {
        totalIncome,
        totalExpense,
        totalAmount,
      },
    });

  } catch (err) {
    next(err);
  }
};

// @desc    Get single transaction
export const getTransactionById = async (req, res, next) => {
  try {
    const transaction = await Transaction.findById(req.params.id);
    if (!transaction)
      return res.status(404).json({ error: "Transaction not found" });
    res.json(transaction);
  } catch (err) {
    next(err);
  }
};

// @desc    Update transaction
export const updateTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!transaction)
      return res.status(404).json({ error: "Transaction not found" });

    res.json(transaction);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete transaction
export const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(req.params.id);
    if (!transaction)
      return res.status(404).json({ error: "Transaction not found" });

    res.json({ message: "Transaction deleted successfully" });
  } catch (err) {
    next(err);
  }
};
