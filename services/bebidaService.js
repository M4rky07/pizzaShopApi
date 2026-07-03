const fs = require('fs');
const path = require('path');

function getBebidas() {
    const caminho = path.join(__dirname, '../data/db.json');
    const dados = fs.readFileSync(caminho, 'utf-8');
    const db = JSON.parse(dados);
    return db.bebidas;
}

function getBebidaById(id) {
    const bebidas = getBebidas();
    return bebidas.find(bebida => bebida.id === Number(id));
}

module.exports = {
    getBebidas,
    getBebidaById
};

