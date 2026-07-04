const express = require('express');
const router = express.Router();

const bebidaService = require('../services/bebidaService');

router.get('/', (req, res) => {
  const bebidas = bebidaService.getBebidas();
  res.json(bebidas);
});

router.get('/:id', (req, res) => {
  const bebidaId = req.params.id;
  const bebida = bebidaService.getBebidaById(bebidaId);

  if (bebida) {
    res.json(bebida);
  } else {
    res.status(404).json({ message: 'Bebida não encontrada' });
  }
});

module.exports = router;