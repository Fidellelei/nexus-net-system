const mongoose = require("mongoose")

const supportSchema =
  new mongoose.Schema(
    {
      customerName: {
        type: String,
        required: true,
      },

      issue: {
        type: String,
        required: true,
      },

      description: {
        type: String,
        required: true,
      },

      status: {
        type: String,
        default: "Pending",
      },
    },
    {
      timestamps: true,
    }
  )

module.exports =
  mongoose.model(
    "Support",
    supportSchema
  )