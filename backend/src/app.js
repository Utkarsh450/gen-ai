const express = require("express")
require("dotenv").config();
const app = express();
const indexRoutes = require("./routes/index.routes")
const cors = require("cors");

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173"
}
));

app.use("/", indexRoutes)

module.exports = app;