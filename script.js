"use strict";

/* ==========================================================
   Viagem pelo Sistema Solar - JavaScript
   1) Filtro de planetas por tipo
   2) Balança espacial: calcula o peso em cada planeta
   ========================================================== */

const GRAVIDADE_TERRA = 9.81;
const PESO_MAXIMO = 500;

const cards = document.querySelectorAll(".card");

/* ---------- 1) Filtro ---------- */
const botoesFiltro = document.querySelectorAll(".filtro");
const contagem = document.getElementById("contagem");

function aplicarFiltro(filtro) {
  let visiveis = 0;

  cards.forEach(function (card) {
    const mostrar = filtro === "todos" || card.dataset.categoria === filtro;
    card.hidden = !mostrar;
    if (mostrar) {
      visiveis++;
    }
  });

  botoesFiltro.forEach(function (botao) {
    botao.setAttribute("aria-pressed", String(botao.dataset.filtro === filtro));
  });

  contagem.textContent =
    visiveis === 1 ? "Mostrando 1 planeta." : "Mostrando " + visiveis + " planetas.";
}

botoesFiltro.forEach(function (botao) {
  botao.addEventListener("click", function () {
    aplicarFiltro(botao.dataset.filtro);
  });
});

/* ---------- 2) Balança espacial ---------- */
const form = document.getElementById("form-peso");
const campo = document.getElementById("peso");
const mensagem = document.getElementById("msg-peso");
const resumo = document.getElementById("resumo-peso");
const lista = document.getElementById("resultados");
const botaoLimpar = document.getElementById("limpar");

function formatar(numero) {
  return numero.toLocaleString("pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  });
}

function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = "mensagem " + tipo;
}

function limparResultado() {
  lista.replaceChildren();
  resumo.textContent = "Preencha o peso e clique em Calcular para ver o resultado.";
  resumo.hidden = false;
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const texto = campo.value.trim().replace(",", ".");

  if (texto === "") {
    limparResultado();
    mostrarMensagem("Digite o seu peso em quilogramas.", "erro");
    campo.focus();
    return;
  }

  const peso = Number(texto);

  if (Number.isNaN(peso)) {
    limparResultado();
    mostrarMensagem("Valor inválido. Use apenas números, por exemplo 70 ou 70,5.", "erro");
    campo.focus();
    return;
  }

  if (peso <= 0 || peso > PESO_MAXIMO) {
    limparResultado();
    mostrarMensagem("Informe um peso maior que 0 e até " + PESO_MAXIMO + " kg.", "erro");
    campo.focus();
    return;
  }

  lista.replaceChildren();

  let maior = null;
  let menor = null;

  cards.forEach(function (card) {
    const nome = card.dataset.nome;
    const gravidade = Number(card.dataset.gravidade);
    const pesoNoPlaneta = peso * (gravidade / GRAVIDADE_TERRA);

    const item = document.createElement("li");
    const rotulo = document.createElement("span");
    const valor = document.createElement("strong");
    rotulo.textContent = nome;
    valor.textContent = formatar(pesoNoPlaneta) + " kg";
    item.append(rotulo, valor);
    lista.appendChild(item);

    if (maior === null || pesoNoPlaneta > maior.valor) {
      maior = { nome: nome, valor: pesoNoPlaneta };
    }
    if (menor === null || pesoNoPlaneta < menor.valor) {
      menor = { nome: nome, valor: pesoNoPlaneta };
    }
  });

  resumo.textContent =
    "Com " + formatar(peso) + " kg na Terra, você pesaria mais em " + maior.nome +
    " (" + formatar(maior.valor) + " kg) e menos em " + menor.nome +
    " (" + formatar(menor.valor) + " kg).";
  resumo.hidden = false;

  mostrarMensagem("Cálculo realizado com sucesso!", "ok");
});

botaoLimpar.addEventListener("click", function () {
  campo.value = "";
  mensagem.textContent = "";
  mensagem.className = "mensagem";
  limparResultado();
  campo.focus();
});
