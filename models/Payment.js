const mongoose = require("mongoose")

const paymentSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },

    amount: {
      type: String,
      required: true,
    },

    method: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      default: "Paid",
    },

    paymentDate: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model(
  "Payment",
  paymentSchema
)