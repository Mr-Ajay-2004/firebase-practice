const express = require("express");
const cors = require("cors");
const DB = require("./config/fb");
const {
  addtasks,
  gettasks,
  getid,
  updatebyid,
  deletebyid,
  panigation
} = require("./controllers/crudcontrollers");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.post("/tasks", addtasks);
app.get("/tasks", gettasks);
app.get("/tasks/:id", getid);
app.get("/pagination",panigation)
app.put("/tasks/:id", updatebyid);
app.delete("/tasks/:id", deletebyid);

app.listen(5000, () => {
  console.log("Server is Running on port 5000");
});
