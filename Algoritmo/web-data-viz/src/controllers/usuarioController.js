var usuarioModel = require("../models/usuarioModel");

function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está indefinida!");
    } else {

        usuarioModel.autenticar(email, senha)
            .then(
                function (resultadoAutenticar) {
                    console.log(`\nResultados encontrados: ${resultadoAutenticar.length}`);
                    console.log(`Resultados: ${JSON.stringify(resultadoAutenticar)}`); // transforma JSON em String
                    if(resultadoAutenticar.length==1){
                        console.log(resultadoAutenticar)
                    }
                        if(resultadoAutenticar.length>0){
                            res.json({
                                id: resultadoAutenticar[0].idCliente,
                                nome: resultadoAutenticar[0].nomeCliente,
                                email: resultadoAutenticar[0].emailCliente,
                                telefone: resultadoAutenticar[0].telefoneCliente,
                                fkEmpresa: resultadoAutenticar[0].fkEmpresa,
                                permissao: resultadoAutenticar[0].permissaoCliente
                            });
                    }
                    else if(resultadoAutenticar.length==0){
                        res.status(403).send("email invalido ou senha invalida")
                    }else{
                         res.status(403).send("mais de 1 usuario cadastrado")
                    }
                }

            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log("\nHouve um erro ao realizar o login! Erro: ", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }

}

function cadastrar(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo cadastro.html
    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var telefone = req.body.telefoneServer;
    var senha = req.body.senhaServer;
    var fkEmpresa = req.body.fkEmpresaServer;
    var permissao = req.body.permissaoServer;


    // Faça as validações dos valores
    if (nome == undefined) {
        res.status(400).send("Seu nome está undefined!");
    } else if (email == undefined) {
        res.status(400).send("Seu email está undefined!");
    }  else if(telefone == undefined){
        res.status(400).send("seu telefone esta undefined");
    }
    else if (senha == undefined) {
        res.status(400).send("Sua senha está undefined!");
    }
    else if (fkEmpresa == undefined) {
        res.status(400).send("fkEmpresa está undefined!");
    }
   
     else {

        // Passe os valores como parâmetro e vá para o arquivo usuarioModel.js
        if (permissao == undefined) {
            permissao = 2;
        }

        usuarioModel.cadastrar(nome, email, telefone, senha, fkEmpresa, permissao)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao realizar o cadastro! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

module.exports = {
    autenticar,
    cadastrar
}
