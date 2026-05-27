const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
const { authenticate, authorizeRole } = require("../middleware/auth");
const { getRoleByEmail } = require("../services/authService");

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

router.get("/auth/google", (req, res, next) => {
  // allow client to pass a `redirect` query param to return after auth
  const state = req.query.redirect || "";
  passport.authenticate("google", { scope: ["profile", "email"], state })(
    req,
    res,
    next,
  );
});

router.get("/auth/google/callback", (req, res, next) => {
  passport.authenticate("google", { session: false }, (err, user, info) => {
    if (err || !user)
      return res.status(401).json({ error: info || "Authentication failed" });
    const role = getRoleByEmail(user.email) || "user";
    const token = jwt.sign(
      { email: user.email, name: user.name, role },
      JWT_SECRET,
      { expiresIn: "8h" },
    );
    // set httpOnly cookie and redirect to client
    res.cookie("token", token, { httpOnly: true, secure: false });
    const redirectTo = req.query.state || CLIENT_URL;
    return res.redirect(`${redirectTo}?token=${token}`);
  })(req, res, next);
});

router.get("/auth/me", authenticate, (req, res) => {
  res.json({ user: req.user });
});

router.post("/auth/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ ok: true });
});

// example protected route for admins
router.get("/admin", authenticate, authorizeRole("admin"), (req, res) => {
  res.json({ secret: "only admins see this" });
});

module.exports = router;
