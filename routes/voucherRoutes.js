const express = require("express")

const router = express.Router()

const {
  getVouchers,
  createVoucher,
  deleteVoucher,
} = require("../controllers/voucherController")

router.get("/", getVouchers)

router.post("/", createVoucher)

router.delete("/:id", deleteVoucher)

module.exports = router