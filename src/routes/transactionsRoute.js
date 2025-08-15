import express from "express"
import { sql } from "../config/db.js";
import {createTransction, deleteTransaction, getSummarybyUserId, getTransactionByuserId} from "../controller/transactionsController.js";

const router = express.Router()

router.get("/:userId", getTransactionByuserId)
router.post("/", createTransction)
router.delete("/:id", deleteTransaction)
router.get("/summary/:userId", getSummarybyUserId)

export default router

