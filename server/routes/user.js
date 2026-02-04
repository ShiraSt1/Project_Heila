const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router=express.Router();

const userController=require("../Controllers/userController")
const verifyJWT=require("../middleware/verifyJWT")

router.post("/register",userController.register)
router.post("/login",userController.login)

module.exports=router