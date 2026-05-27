const express = require("express")

const router = express.Router()

const {
  getHotspotUsers,
  createHotspotUser,
  deleteHotspotUser,
} = require("../controllers/hotspotController")

router.get("/", getHotspotUsers)

router.post("/", createHotspotUser)

router.delete("/:id", deleteHotspotUser)

module.exports = router