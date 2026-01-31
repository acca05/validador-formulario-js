function validarNome(nome) {
  return nome.length >= 3;
}

function validarEmail(email) {
  return email.includes("@");
}

function validarSenha(senha) {
  return senha.length >= 6;
}

// Testes
const nome = "Ana";
const email = "ana@email.com";
const senha = "123456";

if (validarNome(nome) && validarEmail(email) && validarSenha(senha)) {
  console.log("Formulário válido");
} else {
  console.log("Formulário inválido");
}
