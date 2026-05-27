const Payment = require("../models/Payment")

const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find()

    res.json(payments)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const createPayment = async (
  req,
  res
) => {
  try {
    const payment =
      await Payment.create(req.body)

    res.status(201).json(payment)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const deletePayment = async (
  req,
  res
) => {
  try {
    await Payment.findByIdAndDelete(
      req.params.id
    )

    res.json({
      message:
        "Payment deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

module.exports = {
  getPayments,
  createPayment,
  deletePayment,
}