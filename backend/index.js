require("dotenv").config();
const express = require("express");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const cookieParser = require("cookie-parser");
const routes = require("./routes/routes");
const { findOrCreateUser } = require("./services/authService");

const app = express();
app.use(express.json());
app.use(cookieParser());

const BASE_URL = process.env.BASE_URL || `http://localhost:4000`;

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${BASE_URL}/auth/google/callback`,
      passReqToCallback: true,
    },
    async (req, accessToken, refreshToken, profile, done) => {
      try {
        const email =
          (profile.emails && profile.emails[0] && profile.emails[0].value) ||
          null;
        if (!email)
          return done(null, false, {
            message: "No email found in Google profile",
          });
        const user = await findOrCreateUser({
          email,
          name: profile.displayName,
        });
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    },
  ),
);

app.use(passport.initialize());

app.use("/", routes);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Auth server running on ${BASE_URL}`);
});

module.exports = app;
