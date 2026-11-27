var database = require("../database/config")

function autenticar(email, senha) {
    console.log("ACESSEI O USUARIO MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function entrar(): ", email, senha)
    var instrucaoSql = `
        SELECT idCliente, nomeCliente, telefoneCliente, emailCliente, senhaCliente, fkEmpresa, permissaoCliente
        FROM usuario
        WHERE emailCliente = '${email}' AND senhaCliente = '${senha}' AND statusCliente = 1;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

// Coloque os mesmos parâmetros aqui. Vá para a var instrucaoSql
function cadastrar(nome, email, telefone, senha, fkEmpresa, permissao) {
    var instrucaoSql = `
        INSERT INTO usuario (nomeCliente, emailCliente, telefoneCliente, senhaCliente, fkEmpresa, permissaoCliente)
        VALUES ('${nome}', '${email}', '${telefone}', '${senha}', '${fkEmpresa}', '${permissao}');
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    autenticar,
    cadastrar
};
