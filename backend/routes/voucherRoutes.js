const express = require("express")

const router = express.Router()

router.get("/", (req, res) => {
  res.json({
    message: "Voucher route working"
  })
})

module.exports = router