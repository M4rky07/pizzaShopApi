const express = require("express");
const pedidoService = require("../services/pedidoService");

const router = express.Router();

router.post("/", (req, res) => {
  const pedido = req.body;

  try {
    const novoPedido = pedidoService.criarPedido(pedido);

    res.status(201).json({
      success: true,
      message: "Pedido criado com sucesso.",
      pedido: novoPedido,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erro ao criar o pedido.",
    });
  }
});

module.exports = router;