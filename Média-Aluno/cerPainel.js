//Pegar a funcao calcularMedia do HTML e adicionar uma função
function calcularMedia() {
    //Pegar o valor do input id nome
    let nome = document.getElementById("nome").value;
    //Pegar o valor do input id n1 e trasnformar em número
    let n1 = Number(document.getElementById("n1").value);
    //Pegar o valor do input id n2 e trasnformar em número
    let n2 = Number(document.getElementById("n2").value);
    //Pegar o valor do input id n3 e trasnformar em número
    let n3 = Number(document.getElementById("n3").value);
    //Pegar o valor do input id curso
    let curso = document.getElementById("curso").value;

    //Calcular a média dos valores obtidos
    let media = (n1 + n2 + n3) / 3


    if (media >= 7) {
        document.getElementById("Aluno").innerText = nome; //Acessar a coluna id Aluno e adicionar o valor da variável nome
        document.getElementById("Media").innerText = "Aprovado"; //Acessar a coluna id Media e adicionar string "Aprovado"
        document.getElementById("nomeCurso").innerText = curso; //Acessar a coluna id nomeCurso e adicionar o valor da variável curso
    } else if (media >= 5 && media < 7) {
        document.getElementById("Aluno").innerText = nome; //Acessar a coluna id Aluno e adicionar o valor da variável nome
        document.getElementById("Media").innerText = "Recuperação"; //Acessar a coluna id Media e adicionar string "Aprovado"
        document.getElementById("nomeCurso").innerText = curso; //Acessar a coluna id nomeCurso e adicionar o valor da variável curso
    } else {
        document.getElementById("Aluno").innerText = nome; //Acessar a coluna id Aluno e adicionar o valor da variável nome
        document.getElementById("Media").innerText = "Reprovado"; //Acessar a coluna id Media e adicionar string "Aprovado"
        document.getElementById("nomeCurso").innerText = curso; //Acessar a coluna id nomeCurso e adicionar o valor da variável curso
    }
}
//Final do Resultado