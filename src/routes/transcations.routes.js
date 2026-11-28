const {Router} = require('express');
const authMiddleware =require("../middlewares/auth.middleware")
const transcationRoutes = Router();
const transactionController = require("../controllers/transaction.controller");  
const transactionModel = require('../models/transaction.model');

/**
 *  - POST /api/transactions
 *  - Create a new transaction
 */
transcationRoutes.post("/",authMiddleware.authMiddleware,transactionController.createTransaction)


/**
 * - POST/api/transactions/system/initial-funds
 * - Create initial funds transaction from system user
 */
transcationRoutes.post("/system/inital-funds" , authMiddleware.authSystemUserMiddleware ,transactionController.createInitialFundsTransaction)

module.exports = transcationRoutes;

