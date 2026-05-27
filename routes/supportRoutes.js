const express = require("express")

const router =
  express.Router()

const {
  getTickets,
  createTicket,
  deleteTicket,
} = require(
  "../controllers/supportController"
)

router.get(
  "/",
  getTickets
)

router.post(
  "/",
  createTicket
)

router.delete(
  "/:id",
  deleteTicket
)

module.exports = router