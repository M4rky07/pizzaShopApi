const express = require("express");
const pizzaRoutes = require("./routes/pizzaRoutes");
const bebidaRoutes = require("./routes/bebidaRoutes");

const app = express();

app.use(express.json());

app.use("/pizzas", pizzaRoutes);
app.use("/bebidas", bebidaRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});