let botao = document.querySelector("#calcular-btn");

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    botao.click();
  }
});

function clickBtn() {
  let nome = document.querySelector("#nome");
  let altura = document.querySelector("#altura");
  let peso = document.querySelector("#peso");

  nome = nome.value;
  altura = altura.value;
  peso = peso.value;

  calcular(nome, altura, peso);
}

const calcular = (nome, altura, peso) => {
  let contemTodasLetras = /^[A-Za-z]+$/.test(nome);

  nome = nome
    .toLowerCase()
    .split(" ")
    .map(
      (nomeEditado) =>
        nomeEditado.charAt(0).toUpperCase() + nomeEditado.slice(1),
    )
    .join(" ");

  let imc = (peso / altura ** 2).toFixed(2);

  condicaoIMC(imc, nome, contemTodasLetras, peso, altura);
};

const condicaoIMC = (imc, nome, contemTodasLetras, peso, altura) => {
  let resultado = document.querySelector("#resultado");

  if (!nome || !contemTodasLetras || !peso || !altura) {
    resultado.innerHTML =
      "Por favor, insira seu nome, altura e peso corretamente.";
  } else if (imc > 0 && imc < 16) {
    resultado.innerHTML = `${nome} seu IMC é de ${imc.replace(".", ",")}, você está com magreza grave`;
  } else if (imc >= 16 && imc < 17) {
    resultado.innerHTML = `${nome} seu IMC é de ${imc.replace(".", ",")}, você está com magreza moderada`;
  } else if (imc >= 17 && imc < 18.5) {
    resultado.innerHTML = `${nome} seu IMC é de ${imc.replace(".", ",")}, você está com magreza leve`;
  } else if (imc >= 18.5 && imc < 25) {
    resultado.innerHTML = `${nome} seu IMC é de ${imc.replace(".", ",")}, você está saudável`;
  } else if (imc >= 25 && imc < 30) {
    resultado.innerHTML = `${nome} seu IMC é de ${imc.replace(".", ",")}, você está com sobrepeso`;
  } else if (imc >= 30 && imc < 35) {
    resultado.innerHTML = `${nome} seu IMC é de ${imc.replace(".", ",")}, você está com obesidade grau 1`;
  } else if (imc >= 35 && imc <= 40) {
    resultado.innerHTML = `${nome} seu IMC é de ${imc.replace(".", ",")}, você está com obesidade grau 2`;
  } else {
    resultado.innerHTML = `${nome} seu IMC é de ${imc.replace(".", ",")}, você está com obesidade grau 3`;
  }
};
