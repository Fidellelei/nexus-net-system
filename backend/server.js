require("dotenv").config()

const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const morgan = require("morgan")
const cookieParser = require("cookie-parser")

const connectDB = require("./config/db")

const authRoutes = require("./routes/authRoutes")
const customerRoutes = require("./routes/customerRoutes")
const packageRoutes = require("./routes/packageRoutes")
const hotspotRoutes = require("./routes/hotspotRoutes")
const voucherRoutes = require("./routes/voucherRoutes")
const paymentRoutes = require("./routes/paymentRoutes")
const analyticsRoutes = require("./routes/analyticsRoutes")
const supportRoutes = require("./routes/supportRoutes")

const app = express()

connectDB()

app.use(express.json())
app.use(cors())
app.use(helmet())
app.use(cookieParser())
app.use(morgan("dev"))

app.get("/", (req, res) => {
  res.json({
    message: "Nexus Net API Running"
  })
})

app.use("/api/auth", authRoutes)
app.use("/api/customers", customerRoutes)
app.use("/api/packages", packageRoutes)
app.use("/api/hotspot", hotspotRoutes)
app.use("/api/vouchers", voucherRoutes)
app.use("/api/payments", paymentRoutes)
app.use("/api/analytics", analyticsRoutes)
app.use("/api/support", supportRoutes)

const PORT = process.env.PORT || 5000

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
)