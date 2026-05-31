const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/employees")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  job: String,
});

const Employee = mongoose.model(
  "Employee",
  employeeSchema
);

// GET
app.get("/api/employees", async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

// POST
app.post("/api/employees", async (req, res) => {
  const employee = await Employee.create(req.body);
  res.json(employee);
});

// PUT
app.put("/api/employees/:id", async (req, res) => {
  const employee = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(employee);
});

// DELETE
app.delete("/api/employees/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);

  res.json({
    message: "Employee Deleted",
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});