const Package = require("../models/Package")

const getPackages = async (req, res) => {
  try {
    const packages = await Package.find()

    res.json(packages)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const createPackage = async (req, res) => {
  try {
    const newPackage = await Package.create(
      req.body
    )

    res.status(201).json(newPackage)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const deletePackage = async (req, res) => {
  try {
    await Package.findByIdAndDelete(
      req.params.id
    )

    res.json({
      message: "Package deleted",
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

module.exports = {
  getPackages,
  createPackage,
  deletePackage,
}