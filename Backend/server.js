require("dotenv").config();

const express = require("express");
const cors = require("cors");
require("./config/db");
const linkRoutes = require("./routes/linkRoutes");

const app = express();

app.set("trust proxy", 1);
app.use(cors());
app.use(express.json());
app.use("/api/links", linkRoutes);

app.get("/", (req, res) => {
  res.send("LinkLens Backend Running 🚀");
});

const port = Number(process.env.PORT) || 5000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
