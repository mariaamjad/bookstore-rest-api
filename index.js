const express = require("express");
const connectDB = require("./config/db");
require("dotenv").config();

const bookRoutes = require("./routes/bookRoutes");

const app = express();

connectDB();

app.use(express.json());

app.use('/api', bookRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Server Running........');
})