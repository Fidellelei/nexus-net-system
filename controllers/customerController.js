const Customer = require("../models/Customer")

const getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find()
    res.json(customers)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const createCustomer = async (req, res) => {
  try {
    const customer = await Customer.create(req.body)

    res.status(201).json(customer)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const deleteCustomer = async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id)

    res.json({
      message: "Customer deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

module.exports = {
  getCustomers,
  createCustomer,
  deleteCustomer,
}