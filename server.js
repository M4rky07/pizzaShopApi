const express = require("express");
const cors = require("cors");

const pizzaRoutes = require("./routes/pizzaRoutes");
const bebidaRoutes = require("./routes/bebidaRoutes");
const pedidoRoutes = require("./routes/pedidoRoutes");



const app = express();

app.use(cors());

app.use(express.json());

app.use("/pizzas", pizzaRoutes);
app.use("/bebidas", bebidaRoutes);
app.use("/pedidos", pedidoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(3000, () => {
  console.log(`Server is running on port ${PORT}`);
});