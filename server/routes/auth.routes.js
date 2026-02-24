const { singin, registeremployee, verifyOTP, forgetPassword, changePassword, signout, sendOtp } = require("../controllers/auth.controller")

const  router = require("express").Router()


router
.post("/signin", singin)
.post("/register-employee", registeremployee)
.post("/sigout", signout)
.post("/send-otp", sendOtp)
.post("/verfy-otp", verifyOTP)
.post("/forget-password", forgetPassword)
.post("/change-password", changePassword)

module.exports = router