import chalk from "chalk";

export default async function createEmail() {
  const nomes = ["yas", "ana", "joao", "maria", "pedro"];
  const sobrenomes = ["silva", "souza", "alves", "costa"];
  const dominios = ["gmail.com", "outlook.com", "hotmail.com"];

  const nome = nomes[Math.floor(Math.random() * nomes.length)];
  const sobrenome = sobrenomes[Math.floor(Math.random() * sobrenomes.length)];
  const numero = Math.floor(Math.random() * 1000);

  const dominio = dominios[Math.floor(Math.random() * dominios.length)];

  const email = `${nome}.${sobrenome}${numero}@${dominio}`;

  console.log(chalk.green("Email gerado: "), chalk.white.bold(email));
}

