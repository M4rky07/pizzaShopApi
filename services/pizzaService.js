const fs = require('fs');
const path = require('path');

function getPizzas(){
    const caminho = path.join(__dirname, '../data/db.json');
    const dados = fs.readFileSync(caminho, 'utf-8');
    const db = JSON.parse(dados);
    return db.pizzas;
}

function getPizzaById(id) {
    const pizzas = getPizzas();
    return pizzas.find(pizza => pizza.id === Number(id));

}

module.exports = {
    getPizzas,
    getPizzaById
};