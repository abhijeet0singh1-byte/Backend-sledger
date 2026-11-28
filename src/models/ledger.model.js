const mongoose =require("mongoose");
 
const ledgerSchema = new mongoose.Schema({
 account :{
  type : mongoose.Schema.Types.ObjectId,
  ref : "account",
  required : [true , "Ledger must be associated with an account"],
  index: true,
  immutable : true
 },
 amount :{
  type:Number,
  required :[true,"Ledger must have an amount"],
  immutable : true
 },
 transaction: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "transcation",
  required: [true, "Ledger must be associated with a transaction"],
  index: true,
  immutable: true
 },
 type :{
  type: String,
  enum: {
    values: ["credit", "debit"],
    message: "Type must be either credit or debit"
  },
  required: [true, "Ledger must have a type"],
  immutable: true     
 }

})

function preventLedgerModification(){
  throw new Error("Ledger cannot be modified after creation");
  }

  ledgerSchema.pre("findOneAndUpdate", preventLedgerModification);
  ledgerSchema.pre("updateOne", preventLedgerModification);
  ledgerSchema.pre("updateMany", preventLedgerModification);
  ledgerSchema.pre("update", preventLedgerModification);
  ledgerSchema.pre("deleteOne", preventLedgerModification);
   ledgerSchema.pre("remove", preventLedgerModification);
   ledgerSchema.pre("findOneAndDelete", preventLedgerModification);
   ledgerSchema.pre("findOneAndReplace  ", preventLedgerModification);


const ledgerModel = mongoose.model("ledger",ledgerSchema)

module.exports = ledgerModel