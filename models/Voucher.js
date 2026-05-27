const mongoose = require("mongoose")

const voucherSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
    },

    plan: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      default: "Unused",
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model(
  "Voucher",
  voucherSchema
)