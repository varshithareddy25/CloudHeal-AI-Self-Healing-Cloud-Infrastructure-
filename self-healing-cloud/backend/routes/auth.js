const express = require("express");
const fs = require("fs");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

const USERS_FILE = "./users.json";

/* =========================
   SIGNUP
========================= */

router.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    const users = JSON.parse(
      fs.readFileSync(USERS_FILE)
    );

    const existingUser = users.find(
      (u) => u.email === email
    );

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    users.push({
      email,
      password: hashedPassword,
    });

    fs.writeFileSync(
      USERS_FILE,
      JSON.stringify(users, null, 2)
    );

    res.json({
      message: "Signup successful",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Signup failed",
    });
  }
});

/* =========================
   LOGIN
========================= */

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const users = JSON.parse(
      fs.readFileSync(USERS_FILE)
    );

    const user = users.find(
      (u) => u.email === email
    );

    if (!user) {
      return res.status(400).json({
        message: "Invalid Email",
      });
    }

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!validPassword) {
      return res.status(400).json({
        message: "Wrong Password",
      });
    }

    const token = jwt.sign(
      { email: user.email },
      "cloudheal_secret",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login Successful",
      token,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Login failed",
    });
  }
});

module.exports = router;