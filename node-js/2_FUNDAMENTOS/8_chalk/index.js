const chalk = require("chalk");

const nota = 7;

if (nota >= 7) {
  console.log(chalk.green.bold("parabéns você foi aprovado!"));
} else {
  console.log(chalk.bgRed.bold("Você precisa fazer a prova de recuperação"));
}
