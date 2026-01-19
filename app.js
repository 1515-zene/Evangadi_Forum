require("dotenv").config();
const express = require("express");
const app = express();
const port = 9000;

constcors = require("cors");

app.use(cors());

// db connection
const dbConnection = require("./db/dbConfig");

// user routes middleware file
const userRoutes = require("./routes/userRoute");

// question routes middleware file
const questionsRoutes = require("./routes/questionRoute");

// authentication middleware file
const authMiddleware = require("./middleware/authMiddleware");

// json middleware to extract json data
app.use(express.json());

// Mount user routes
app.use("/api/users", userRoutes);

// question routes middleware ??
app.use("/api/questions", authMiddleware, questionsRoutes);
// answers routes middleware ??

// Root route
app.get("/", (req, res) => {
  res.send("Hello World! I'm Zenebe Hustler Of Tech Stack....");
});

async function start() {
  try {
    const result = await dbConnection.execute("select 'test' ");
    await app.listen(port);
    console.log("database connection established");
    console.log(`listening on ${port}`);
    console.log(result);
  } catch (error) {
    console.log(error.message);
  }
}

start();
