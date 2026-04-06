const express = require("express")
const app = express()

app.use(express.json());

const routs = require("./routs/user.routes")
app.use("/api", routs)
module.exports = app;