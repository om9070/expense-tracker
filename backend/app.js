import express from "express";
import morgan from "morgan";
import cors from "cors";
import transactionRoutes from "./routes/transactionRoutes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/transactions", transactionRoutes);

// Error handler
app.use(errorHandler);

export default app;
