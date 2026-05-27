const HotspotUser = require(
  "../models/HotspotUser"
)

const getHotspotUsers = async (
  req,
  res
) => {
  try {
    const users = await HotspotUser.find()

    res.json(users)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const createHotspotUser = async (
  req,
  res
) => {
  try {
    const user = await HotspotUser.create(
      req.body
    )

    res.status(201).json(user)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const deleteHotspotUser = async (
  req,
  res
) => {
  try {
    await HotspotUser.findByIdAndDelete(
      req.params.id
    )

    res.json({
      message:
        "Hotspot user deleted successfully",
    })
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

module.exports = {
  getHotspotUsers,
  createHotspotUser,
  deleteHotspotUser,
}