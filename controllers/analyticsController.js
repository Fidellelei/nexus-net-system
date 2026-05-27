const Customer = require("../models/Customer")
const Package = require("../models/Package")
const Voucher = require("../models/Voucher")
const Payment = require("../models/Payment")
const HotspotUser = require("../models/HotspotUser")

const getAnalytics = async (
  req,
  res
) => {
  try {
    const totalCustomers =
      await Customer.countDocuments()

    const totalPackages =
      await Package.countDocuments()

    const totalVouchers =
      await Voucher.countDocuments()

    const totalPayments =
      await Payment.countDocuments()

    const totalHotspotUsers =
      await HotspotUser.countDocuments()

    const payments =
      await Payment.find()

    const totalRevenue =
      payments.reduce(
        (sum, payment) =>
          sum +
          Number(payment.amount || 0),
        0
      )

    res.json({
      totalCustomers,
      totalPackages,
      totalVouchers,
      totalPayments,
      totalHotspotUsers,
      totalRevenue,
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

module.exports = {
  getAnalytics,
}