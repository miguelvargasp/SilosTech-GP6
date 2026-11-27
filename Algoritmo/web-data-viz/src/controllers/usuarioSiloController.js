var usuarioSiloModel = require("../models/usuarioSiloModel");

function vincular(req, res) {
  var fkUsuario = req.body.fkUsuario;
  var fkSilo = req.body.fkSilo;
  var nivelAcesso = req.body.nivelAcesso;
  var receberAlerta = req.body.receberAlerta;

  if (fkUsuario == undefined) {
    res.status(400).send("fkUsuario está undefined!");
  } else if (fkSilo == undefined) {
    res.status(400).send("fkSilo está undefined!");
  } else {
    if (nivelAcesso == undefined) {
      nivelAcesso = 0;
    }

    if (receberAlerta == undefined) {
      receberAlerta = 1;
    }

    usuarioSiloModel
      .vincularUsuarioSilo(fkUsuario, fkSilo, nivelAcesso, receberAlerta)
      .then(function (resultado) {
        res.status(201).json(resultado);
      })
      .catch(function (erro) {
        console.log(erro);
        console.log(
          "Houve um erro ao vincular usuario e silo.",
          erro.sqlMessage
        );
        res.status(500).json(erro.sqlMessage);
      });
  }
}

function listarPorUsuario(req, res) {
  var fkUsuario = req.params.fkUsuario;

  if (req.idUsuarioAutenticado && req.idUsuarioAutenticado !== Number(fkUsuario)) {
    res.status(403).send("Usuário não autorizado para consultar este recurso.");
    return;
  }

  if (fkUsuario == undefined) {
    res.status(400).send("fkUsuario está undefined!");
  } else {
    usuarioSiloModel
      .listarSilosPorUsuario(fkUsuario)
      .then(function (resultado) {
        if (resultado.length > 0) {
          res.status(200).json(resultado);
        } else {
          res.status(204).send("Nenhum silo encontrado para este usuário!");
        }
      })
      .catch(function (erro) {
        console.log(erro);
        console.log(
          "Houve um erro ao listar silos por usuario.",
          erro.sqlMessage
        );
        res.status(500).json(erro.sqlMessage);
      });
  }
}

function removerVinculo(req, res) {
  var idUsuarioSilo = req.params.idUsuarioSilo;

  if (idUsuarioSilo == undefined) {
    res.status(400).send("idUsuarioSilo está undefined!");
  } else {
    usuarioSiloModel
      .desativarVinculo(idUsuarioSilo)
      .then(function (resultado) {
        res.status(200).json(resultado);
      })
      .catch(function (erro) {
        console.log(erro);
        console.log(
          "Houve um erro ao desativar vinculo usuario-silo.",
          erro.sqlMessage
        );
        res.status(500).json(erro.sqlMessage);
      });
  }
}

module.exports = {
  vincular,
  listarPorUsuario,
  removerVinculo,
};
