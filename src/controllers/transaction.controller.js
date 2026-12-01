const  transactionModel =require("../models/transaction.model")
const ledgerModel = require("../models/ledger.model")
const emailService = require("../services/email.services")
const accountModel=require("../models/account.model")
const mongoose = require ("mongoose")
/**
 * * - Create a new transaction
 * The 10 step transfer flow:
 *  1. Validate request
 *  2. Validate idempotency key
 *  3. Check account status 
 *  4. Derive sender balance from ledger
 * 5. Create transaction (Pending)
 * 6. Create Debit Ledger entry
 * 7. Create Credit Ledger entry
 * 8. Mark transaction COMPLETED
 * 9. Commit MongoDB SESSion
 * 10. Send email notificatons

 */

async function createTransaction(req,res){


  /**
   * 1.Validate Request
   */

   const {fromAccount , toAccount ,amount,idempotencyKey} = req.body

   if(!fromAccount || !toAccount || !amount || !idempotencyKey){
    return res.status(400).json({
      message : "fromAccount , toAccount ,amount,idempotencyKey are required"
    })
   }

   const fromUserAccount = await accountModel.findOne({
    _id: fromAccount,
   })

   const toUserAccount = await accountModel.findOne({
    _id: toUserAccount,
   })
   if(!fromUserAccount || !toUserAccount){
    return res.status(400).json({
      message: "Invalid fromAccount or toAccount"
    })
   }

   /**
    * 2. Valiadte idempotency key
    */

   const isTransactionAlreadyExists = await transactionModel.findOne({
    idempotencyKey:idempotencyKey
   })

   if(isTransactionAlreadyExists){
    if(isTransactionAlreadyExists.status === "completed"){
     return res.status(200).json({
        message : "Transaction already processed",
        transaction :isTransactionAlreadyExists

      })
    }

    if(isTransactionAlreadyExists.status === "pending"){
     return  res.status(200).json({
        message : "Transaction is still processing "
      })
    }
  
    if(isTransactionAlreadyExists.status === "failed"){
     return  res.status(500).json({
        message : "Transaction processing  is failed previoulsy, please retry"
      })
    }

     if(isTransactionAlreadyExists.status === "reversed"){
    return   res.status(500).json({
        message : "Transaction was reversed , please retry"
      })
    }


   }

   /**
    * 3.Check account status
    */

   if(fromUserAccount.status !=="ACTIVE" || toUserAccount.status !=="ACTIVE"){
    return res.status(400).json({
      message : " Both fromAccount and toAccount must be Active to process transaction"
    })
   }


/**
 * 4. Derive sender balance from ledger
 */
const balance = await fromUserAccount.getBalance()

      if(balance < amount ){
    return res.status(400).json({
      message:`Insufficient balance. Current balance is ${balance} and transaction amount is ${amount}`
    })
       }


/**
 * 5.Create transaction (Pending)
 */
  const session = await mongoose.startSession()
  session.startTransaction()

  const transaction = await transactionModel.create ([{
    fromAccount,
    toAccount,
    amount,
    idempotencyKey,
    status : "pending"
  }],{session})

   const debitLedgerEntry = await ledgerModel.create([{
    account:fromAccountAccount,
    amount : amount,
    transaction : transaction._id,
     type : "debit"
  }], {session})


  const creditLedgerEntry = await ledgerModel.create([{
    account:toAccount,
    amount : amount,
    transaction : transaction._id,
     type : "credit"
  }], {session})
  
  

  transaction.status = "completed"
  await transaction.save({session})

  await session.commitTransaction();
  session.endSession()

  /**
   * 10. Send email notification
   */
   await emailService.sendTransactionEmail(req.user.email, req.user.name, amount, toAccount)
   return res.status(201).json({
      message: "Transaction successful",
      transaction: transaction
   })
  }



  async function createInitialFundsTransaction(req,res){
    const { toAccount , amount , idempotencyKey } = req.body
    if(!toAccount || !amount || !idempotencyKey ){
      return res.status(400).json ({
        message : "toAccount , amount and idempotencyKey are required"
      })
    }
    const toUserAccount =await accountModel.findOne({
      _id: toAccount,
    })
    if(!toUserAccount){
      return res.status(400).json({
        message : "Invalid toAccount"
      })
    }
    const fromUserAccount = await accountModel.findOne({
  
      user : req.user._id
    })
    if(!fromUserAccount){
      return res.status(400).json({
        message : "System user account not found "
      })
    }
    const session = await mongoose.startSession()
    session.startTransaction()
    const transaction = new  transactionModel ({
      fromAccount : fromUserAccount._id,
      toAccount,
      amount,
      idempotencyKey,
      status : "pending"
  })
   const debitLedgerEntry = await ledgerModel.create([{
      account : fromUserAccount._id,
      amount : amount,
     transaction : transaction._id,
      type :"debit"
   }],{session})
    const creditLedgerEntry = await ledgerModel.create([{
      account : toAccount,
      amount : amount,
     transaction : transaction._id,
      type :"credit"
   }],{session})

   transaction.status = "completed"
   await transaction.save({session})

   await session.commitTransaction()
   session.endSession()

   return res.status(201).json({
    message : "Initial funds transaction successful",
    transaction : transaction
   })

  }



  
  module.exports = {
    createTransaction,
    createInitialFundsTransaction
  }