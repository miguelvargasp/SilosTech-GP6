var siloModel = require("../models/siloModel");

function cadastrar(req, res) {
  var nomeSilo = req.body.nomeSiloServer;
  var capacidadeMaximaVolume = req.body.capacidadeServer;
  var fkEmpresa = req.body.fkEmpresaServer;
  var codigoSensor = req.body.codigoSensorServer;

  if (nomeSilo == undefined) {
    res.status(400).send("nomeSilo está undefined!");
    return;
  }

  if (capacidadeMaximaVolume == undefined) {
    res.status(400).send("capacidade está undefined!");
    return;
  }

  if (fkEmpresa == undefined) {
    res.status(400).send("fkEmpresa está undefined!");
    return;
  }

  var codigoFinalSensor = codigoSensor;
  if (codigoFinalSensor == undefined || codigoFinalSensor === "") {
    codigoFinalSensor = `HC-SR04-${Date.now()}`;
  }

  siloModel
    .cadastrarSilo(nomeSilo, capacidadeMaximaVolume, fkEmpresa)
    .then(function (resultadoSilo) {
      var idSiloCriado = resultadoSilo.insertId;

      siloModel
        .cadastrarSensor(idSiloCriado, codigoFinalSensor)
        .then(function (resultadoSensor) {
          res.status(201).json({
            idSilo: idSiloCriado,
            idSensor: resultadoSensor.insertId,
            codigoSensor: codigoFinalSensor,
          });
        })
        .catch(function (erro) {
          console.log(erro);
          res.status(500).json(erro.sqlMessage || erro.message);
        });
    })
    .catch(function (erro) {
      console.log(erro);
      res.status(500).json(erro.sqlMessage || erro.message);
    });
}

function listarPorEmpresa(req, res) {
  var fkEmpresa = req.params.fkEmpresa;

  if (fkEmpresa == undefined) {
    res.status(400).send("fkEmpresa está undefined!");
    return;
  }

  siloModel
    .listarPorEmpresa(fkEmpresa)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).send("Nenhum silo encontrado para esta empresa!");
      }
    })
    .catch(function (erro) {
      console.log(erro);
      res.status(500).json(erro.sqlMessage || erro.message);
    });
}

module.exports = {
  cadastrar,
  listarPorEmpresa,
};
