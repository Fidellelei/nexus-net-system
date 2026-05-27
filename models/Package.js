const mongoose = require("mongoose")

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    speed: {
      type: String,
      required: true,
    },

    price: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model(
  "Package",
  packageSchema
)