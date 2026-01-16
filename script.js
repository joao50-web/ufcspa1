function salvar() {
  const tabela = document.getElementById("grade").innerHTML;
  localStorage.setItem("gradeHoraria", tabela);
  alert("Grade salva com sucesso!");
}

function carregar() {
  const dados = localStorage.getItem("gradeHoraria");
  if (dados) {
    document.getElementById("grade").innerHTML = dados;
  }
}

function salvarTopo() {
  const campos = ["curso", "coordenador", "ano", "curriculo", "semestre"];
  campos.forEach(id => {
    localStorage.setItem(id, document.getElementById(id).value);
  });
}

function carregarTopo() {
  const campos = ["curso", "coordenador", "ano", "curriculo", "semestre"];
  campos.forEach(id => {
    const valor = localStorage.getItem(id);
    if (valor) document.getElementById(id).value = valor;
  });
}

window.onload = function () {
  carregar();
  carregarTopo();
};