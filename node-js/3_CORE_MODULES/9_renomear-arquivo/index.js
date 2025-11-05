const fs = require("fs");

const ArqAntigo = "arquivo.txt";
const ArqNovo = "NovoArquivo.txt";

fs.rename(ArqAntigo, ArqNovo, function (err) {
  if (err) {
    console.log(err);
    return;
  }
  console.log(`O Arquivo ${ArqAntigo} foi renomeado para ${ArqNovo}!`);
});
