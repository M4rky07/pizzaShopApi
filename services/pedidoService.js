const fs = require("fs");
const path = require("path");

function criarPedido(pedido) {
  const caminho = path.join(__dirname, "../data/db.json");

  const dados = fs.readFileSync(caminho, "utf-8");

  const db = JSON.parse(dados);

  pedido.id = Date.now();

  db.pedidos.push(pedido);

  fs.writeFileSync(caminho,JSON.stringify(db, null, 2),"utf-8");

  return pedido;
}

module.exports = {
  criarPedido,
};