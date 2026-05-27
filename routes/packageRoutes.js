const express = require("express")

const router = express.Router()

const {
  getPackages,
  createPackage,
  deletePackage,
} = require("../controllers/packageController")

router.get("/", getPackages)

router.post("/", createPackage)

router.delete("/:id", deletePackage)

module.exports = router