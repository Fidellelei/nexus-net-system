const Voucher = require("../models/Voucher")

const generateCode = () => {
  return Math.random()
    .toString(36)
    .substring(2, 10)
    .toUpperCase()
}

const getVouchers = async (
  req,
  res
) => {
  try {
    const vouchers = await Voucher.find()

    res.json(vouchers)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const createVoucher = async (
  req,
  res
) => {
  try {
    const voucher =
      await Voucher.create({
        code: generateCode(),
        plan: req.body.plan,
      })

    res.status(201).json(voucher)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const deleteVoucher = async (
  req,
  res
) => {
  try {
    await Voucher.findByIdAndDelete(
      req.params.id
    )

    res.json({
      message:
        "Voucher deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

module.exports = {
  getVouchers,
  createVoucher,
  deleteVoucher,
}