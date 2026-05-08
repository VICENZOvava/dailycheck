const url = 'http://localhost:3000/tarefa'; 
const tarefas = [];
let tarefaAtual = null;

const modal = document.getElementById('modal');
const detalhes = document.getElementById('detalhes');

const titulo = document.getElementById('titulo');

const nome = document.getElementById('nome');
const descricao = document.getElementById('descricao');
const inicio = document.getElementById('Inicio');
const fim = document.getElementById('Fim');

const nomeEdit = document.getElementById('nomeEdit');
const descricaoEdit = document.getElementById('descricaoEdit');
const inicioEdit = document.getElementById('inicioEdit');
const fimEdit = document.getElementById('fimEdit');


carregarTarefas();

function abrirModal() {
    modal.classList.remove('oculto');
}

function fecharModal() {
    modal.classList.add('oculto');
}

function fecharDetalhes() {
    detalhes.classList.add('oculto');
}

function carregarTarefas(){
    fetch(url + '/listar')
    .then(response => response.json())
    .then(data =>{
        tarefas.length = 0;
        tarefas.push(...data);
        listarCards();
    })
    .catch(e => alert('Problemas com a conexão da API'));
}

function listarCards(){
    const container = document.querySelector('main');
    container.innerHTML = '';

    tarefas.forEach(tarefa =>{
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
        <h3>${tarefa.nome}</h3>
        <p>${tarefa.descricao}</p>
        <p>Início: ${tarefa.dataInicio}</p>
        <p>Fim: ${tarefa.dataFim}</p>
        `;

        card.onclick = () => abrirTarefa(tarefa);
        container.appendChild(card);
    });
}

function abrirTarefa(tarefa){
   tarefaAtual = tarefa;

   titulo.innerText = tarefa.nome;

   nomeEdit.value = tarefa.nome;
   descricaoEdit.value = tarefa.descricao;

   inicioEdit.value = tarefa.dataInicio;
fimEdit.value = tarefa.dataFim;
   detalhes.classList.remove('oculto');
}

document.querySelector('#form').addEventListener('submit', function(e){
    e.preventDefault();

    const novaTarefa = {
        nome: nome.value,
        descricao: descricao.value,
        dataInicio: inicio.value,
        dataFim: fim.value
    };

    fetch(url + '/cadastrar', {
        method:'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(novaTarefa)
    })
    .then(()=>{
        alert("Tarefa adicionada com sucesso!");
        modal.classList.add('oculto');
        carregarTarefas();
    })
    .catch(()=>alert("Erro ao salvar tarefa"));
});

function salvarEdicao(){
    const tarefaEditada = {
        nome: nomeEdit.value,
        descricao: descricaoEdit.value,
        dataInicio: inicioEdit.value,
        dataFim: fimEdit.value
    };

    fetch(url + '/atualizar/' + tarefaAtual.id,{
        method:'PUT',
        headers:{
            'Content-Type':'application/json'
        },
        body: JSON.stringify(tarefaEditada)
    })
    .then(res=>{
        if(!res.ok) throw new Error();
        return res.json();
    })
    .then(()=>{
        alert("Tarefa atualizada com sucesso!");
        detalhes.classList.add('oculto');
        carregarTarefas();
    })
    .catch(()=>alert("Erro ao editar tarefa"));
}

function excluir(){
    if(!confirm("Deseja excluir essa tarefa?")) return;

    fetch(url + '/excluir/' + tarefaAtual.id,{
        method: 'DELETE'
    })
    .then(()=>{
        alert("Tarefa excluída com sucesso!");
        detalhes.classList.add('oculto');
        carregarTarefas();
    })
    .catch(()=>alert("Erro ao excluir tarefa"));
}