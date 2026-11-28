const mongoose = require('mongoose');


const transcationSchema = new mongoose.Schema({

fromAccount: {
       type: mongoose.Schema.Types.ObjectId,
       ref: "account",
   required: [true, "Transaction must have a from account"],
   index: true
},
toAccount: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "account",
    required: [true, "Transaction must have a to account"],
    index: true
},
status: {
    type: String,
    enum: {
      values: ["pending", "completed", "failed","Reversed"],
      message: "Status must be either pending, completed, failed or reversed",
    },
    default: "pending"
}, 
 amount: {
    type: Number,
    required: [true, "Transaction must have an amount"],
    min: [0, "Transaction amount must be greater than 0"],

},
idempotencyKey: {
    type: String,
    required: [true, "Transaction must have an idempotency key"],
    unique: true,
    index: true
}
} ,
{
  timestamps: true


})

const transactionModel = mongoose.model("transcation", transcationSchema)

module.exports = transactionModel