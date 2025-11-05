const path = require("path");

// path absoluto
console.log(path.resolve("arquivo.txt"));

//formar um path

const midFolder = "relatórios";
const fileName = "luiz.txt";

const finalPath = path.join("/", "arquivos", midFolder, fileName);

console.log(finalPath);
