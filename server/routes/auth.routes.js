const { singin, registeremployee, verifyOTP, forgetPassword, changePassword } = require("../controllers/auth.controller")

const  router = require("express").Router()


router
.post("/signin", singin)
.post("/register-employee", registeremployee)
.post("/sigout", signout)
.post("/send-otp", sendotp)
.post("/verfy-otp", verifyOTP)
.post("/forget-password", forgetPassword)
.post("/change-password", changePassword)

module.exports = router