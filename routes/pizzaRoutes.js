const express = require("express");

const router = express.Router();

const pizzaService = require("../services/pizzaService");

router.get("/", (req, res) => {
  const pizzas = pizzaService.getPizzas();
  res.json(pizzas);
});

router.get("/:id", (req, res) => {
  const pizzaId = req.params.id;
  const pizza = pizzaService.getPizzaById(pizzaId);

  if (pizza) {
    res.json(pizza);
  } else {
    res.status(404).json({ message: "Pizza não encontrada" });
  }
});

module.exports = router;