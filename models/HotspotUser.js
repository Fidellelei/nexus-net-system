const mongoose = require("mongoose")

const hotspotUserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },

    deviceMac: {
      type: String,
      required: true,
    },

    plan: {
      type: String,
      required: true,
    },

    expiry: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model(
  "HotspotUser",
  hotspotUserSchema
)