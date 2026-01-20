import express from "express";
import employeesRouter from "./routes/employees.js";
const app = express();
app.use(express.json());
app.use("/employees", employeesRouter);
app.use((err, req, res, nexst) => {
  console.error(err);
  res.sendStatus(500);
});

export default app;

app.get("/", (req, res) => {
  res.send("Hello employees!");
});
