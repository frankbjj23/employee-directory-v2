import { Router } from "express";
import employees from "#db/employees";

const router = Router();
router.get("/", (req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.post("/", (req, res) => {
  console.log(`REQ BODY: `, req.body);
  const { name } = req.body ?? {};

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).send("Name is required");
  }

  const newEmployee = {
    id: employees.length + 1,
    name: name.trim(),
  };

  employees.push(newEmployee);

  res.status(201).send(newEmployee);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

export default router;
