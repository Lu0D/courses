// import minimist from "minimist"; // importando do modo novo
const minimist = require("minimist");

//externo
const args = minimist(process.argv.slice(2));

//interno
const soma = require("./soma").soma;

soma(2, 4);

const a = parseInt(args["a"]);
const b = parseInt(args["b"]);

soma(a, b);
