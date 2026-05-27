const Support = require(
  "../models/Support"
)

const getTickets = async (
  req,
  res
) => {
  try {
    const tickets =
      await Support.find()

    res.json(tickets)
  } catch (error) {
    res.status(500).json({
      message: error.message,
    })
  }
}

const createTicket =
  async (req, res) => {
    try {
      const ticket =
        await Support.create(
          req.body
        )

      res.status(201).json(
        ticket
      )
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      })
    }
  }

const deleteTicket =
  async (req, res) => {
    try {
      await Support.findByIdAndDelete(
        req.params.id
      )

      res.json({
        message:
          "Ticket deleted successfully",
      })
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      })
    }
  }

module.exports = {
  getTickets,
  createTicket,
  deleteTicket,
}