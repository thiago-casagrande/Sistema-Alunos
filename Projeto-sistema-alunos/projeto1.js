const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
let alunos = [];

function mostrarMenu() {
    console.log("======= SISTEMA DE ALUNOS =======");
    console.log("1 - Cadastrar aluno");
    console.log("2 - Listar alunos");
    console.log("3 - Buscar alunos");
    console.log("4 - Editar aluno");
    console.log("5 - Remover aluno");
    console.log("6 - Mostrar aprovados")
    console.log("7 - Mostrar reprovados")
    console.log("8 - Mostrar média da turma")
    console.log("9 - ordenar alunos")
    console.log("10 - ranking de alunos")
    console.log("11 - Sair");

    rl.question("Escolha uma opção: ", function (opcao) {
        switch (Number(opcao)) {
            case 1:
                cadastrarAluno();
                break;
            case 2:
                listarAlunos();
                break;
            case 3:
                buscarAluno();
                break;
            case 4:
                editarAluno();
                break;
            case 5:
                removerAluno();
                break;
            case 6:
                mostrarAprovados();
                break;
            case 7:
                mostrarReprovados();
                break;
            case 8:
                mostrarMediaTurma();
                break;
            case 9:
                ordenarAlunos();
                break;
            case 10:
                rankingAlunos();
                break;
            case 11:
                console.log("Até logo!");
                rl.close();
                break;

            default:
                console.log("Opção inválida");
                mostrarMenu();
                break;
        }
    });
}
function cadastrarAluno() {
    rl.question("Nome: ", function (nome) {
        rl.question("Nota 1: ", function (nota1) {
            rl.question("Nota 2: ", function (nota2) {
                 alunos.push({
                        nome: nome,
                        nota1: Number(nota1),
                        nota2: Number(nota2)
                    });
                    salvarAlunos();
                    console.log("Aluno cadastrado com sucesso!");
                    mostrarMenu();
            });
        });
    });
}
function listarAlunos(){

    if (alunos.length === 0){
        console.log("\nNenhum aluno cadastrado.");
        mostrarMenu();
        return;
    }

    for (let i = 0; i < alunos.length; i++) {
        console.log("\n === ALUNO ===");
        console.log("Nome: ", alunos[i].nome);
        console.log("Nota 1:", alunos[i].nota1);
        console.log("Nota 2:", alunos[i].nota2);
        
        let media = (alunos[i].nota1 + alunos[i].nota2) / 2;
        console.log("Média: ", media);

        if (media >= 7) {
            console.log("Situação: Aprovado");
        } else {
            console.log("Situação: Reprovado");
        }
    }
    mostrarMenu();
}
function buscarAluno() {
    rl.question("Digite o nome do aluno: ", function(nome) {

        let aluno = alunos.find(function(aluno) {
            return aluno.nome.toLowerCase() === nome.toLowerCase();
        });

        if (aluno) {
            console.log("\n=== ALUNO ENCONTRADO ===");
            console.log("Nome:", aluno.nome);
            console.log("Nota 1:", aluno.nota1);
            console.log("Nota 2:", aluno.nota2);

            let media = (aluno.nota1 + aluno.nota2) / 2;
            console.log("Média:", media);

            if (media >= 7) {
                console.log("Situação: Aprovado");
            } else {
                console.log("Situação: Reprovado");
            }

        } else {
            console.log("Aluno não encontrado.");
        }

        mostrarMenu();
    });
}
function editarAluno() {
    rl.question("Nome do aluno: ", function(nome) {

        let indice = alunos.findIndex(function(aluno) {
            return aluno.nome.toLowerCase() === nome.toLowerCase();
        });

        if (indice === -1) {
            console.log("Aluno não encontrado.");
            mostrarMenu();
            return;
        }

        rl.question("Nova Nota 1: ", function(nota1) {
            rl.question("Nova nota 2: ", function(nota2) {

                alunos[indice].nota1 = Number(nota1);
                alunos[indice].nota2 = Number(nota2);
                salvarAlunos();
                console.log("Aluno editado com sucesso!");
                mostrarMenu();

            });
        });
    });
}
function removerAluno() {
    rl.question("Qual aluno deseja remover: ", function(nome) {
        
        let indice = alunos.findIndex(function(aluno) {
            return aluno.nome.toLowerCase() === nome.toLowerCase();
        });
        if (indice === -1) {
            console.log("Aluno não encontrado.");
            mostrarMenu();
            return;
        }

        alunos.splice(indice, 1);
        salvarAlunos();
        console.log("Aluno removido com sucesso");
        mostrarMenu();
    });
}
function mostrarAprovados() {

    let aprovados = alunos.filter(function(aluno) {

        let media = (aluno.nota1 + aluno.nota2) / 2;

        return media >= 7;

    });

    console.log("\n=== ALUNOS APROVADOS ===");

    if (aprovados.length === 0) {
        console.log("Nenhum aluno aprovado.");
    }else {
        aprovados.forEach(function(aluno) {
            console.log(aluno.nome);
        });
        }
    mostrarMenu();
}
function mostrarReprovados() {
    let reprovados = alunos.filter(function(aluno) {
        let media = (aluno.nota1 + aluno.nota2) /2;
        return media < 7;
    });
    console.log ("\n === ALUNOS REPROVADOS ===");
    if (reprovados.length === 0) {
        console.log("Nenhum aluno reprovado.");
    }else {
        reprovados.forEach(function(aluno) {
        console.log(aluno.nome);
        
        });
    }
    mostrarMenu();
}
function mostrarMediaTurma() {

    if (alunos.length === 0) {
        console.log("Nenhum aluno cadastrado.");
        mostrarMenu();
        return;
    }

    let soma = alunos.reduce(function(total, aluno) {

        let media = (aluno.nota1 + aluno.nota2) / 2;

        return total + media;

    }, 0);

    let mediaTurma = soma / alunos.length;

    console.log("\n=== MÉDIA DA TURMA ===");
    console.log("Média:", mediaTurma.toFixed(2));

    mostrarMenu();
}
function ordenarAlunos() {
    alunos.sort(function(a, b) {
        return a.nome.localeCompare(b.nome);
    })

        console.log("\n=== ALUNOS ORDENADOS ===");

    alunos.forEach(function(aluno) {
        console.log("Nome:", aluno.nome);
        console.log("Nota 1:", aluno.nota1);
        console.log("Nota 2:", aluno.nota2);
    })
    mostrarMenu();
}
function rankingAlunos(){
    alunos.sort(function(a, b) {
        let mediaA = (a.nota1 + a.nota2) / 2;
        let mediaB = (b.nota1 + b.nota2) / 2;
        return mediaB - mediaA;
    });

    console.log("\n === Ranking de Alunos ===");
    alunos.forEach(function(aluno, index) {
        let media = (aluno.nota1 + aluno.nota2) / 2;
        console.log(`${index + 1}. Nome: ${aluno.nome}, Média: ${media.toFixed(2)}`);
        console.log(" ------------------------------");

    })
    mostrarMenu();
}
function salvarAlunos() {
    fs.writeFileSync('alunos.json', JSON.stringify(alunos, null, 2));
}
function carregarAlunos() {
    try {
        let dados = fs.readFileSync('alunos.json', 'utf8');
        alunos = JSON.parse(dados);
            console.log("Alunos carregados com sucesso!");
    } catch (erro) {
        alunos = [];
        console.log("Nenhum aluno cadastrado ainda. Criando uma nova lista...");
    }
}
carregarAlunos();
mostrarMenu();