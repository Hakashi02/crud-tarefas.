const campo = document.getElementById("tarefa");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("lista");

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function criarItem(nome) {
    const item = document.createElement("li");
    const texto = document.createElement("span");
    texto.textContent = nome;
    item.appendChild(texto);

    const editarBotao = document.createElement("button");
    editarBotao.textContent = "Editar";
    editarBotao.addEventListener("click", function () {
        const novo = prompt("Editar tarefa:", texto.textContent);
        if (novo !== null && novo.trim() !== "") {
            const indice = Array.from(lista.children).indexOf(item);
            texto.textContent = novo;
            if (indice !== -1) {
                tarefas[indice] = novo;
                salvarTarefas();
            }
        }
    });
    item.appendChild(editarBotao);

    const apagarBotao = document.createElement("button");
    apagarBotao.textContent = "Apagar";
    apagarBotao.addEventListener("click", function () {
        const indice = Array.from(lista.children).indexOf(item);
        item.remove();
        if (indice !== -1) {
            tarefas.splice(indice, 1);
            salvarTarefas();
        }
    });
    item.appendChild(apagarBotao);

    lista.appendChild(item);
}

tarefas.forEach(function (nome) {
    criarItem(nome);
});

botao.addEventListener("click", function () {
    if (campo.value.trim() === "") {
        alert("Por favor, insira uma tarefa.");
        return;
    }

    criarItem(campo.value);
    tarefas.push(campo.value);
    salvarTarefas();
    campo.value = "";
});