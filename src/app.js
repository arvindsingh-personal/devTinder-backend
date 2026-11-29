require('dotenv').config();
const express = require('express');
const connectDB = require("./config/database");
const User = require('./models/user');
const { validateSignup } = require('./utils/validation');
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const {userAuth} = require("./middlewares/auth");
const authRouter = require('./routes/auth');
const profileRouter = require('./routes/profile');
const requestRouter = require('./routes/request');
const userRouter = require('./routes/user');
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 9000;

app.use(
    cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
})
);
app.use(express.json());
app.use(cookieParser());

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

connectDB().then(() => {
    console.log("Database connection established...");  
    app.listen(PORT, () => console.log("Server running on", PORT));
}).catch(err => {
    console.log("Databse can not be connected!!", err);
});