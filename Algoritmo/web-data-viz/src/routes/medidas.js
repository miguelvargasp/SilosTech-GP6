var express = require("express");
var router = express.Router();

var medidaController = require("../controllers/medidaController");
var autenticacao = require("../middlewares/autenticacao");

router.get("/ultimas/silo/:idSilo", function (req, res) {
  medidaController.buscarUltimasMedidasPorSilo(req, res);
});

router.get("/tempo-real/sensor/:idSensor", function (req, res) {
  medidaController.buscarMedidaTempoRealPorSensor(req, res);
});

router.get(
  "/dashboard/usuario/:fkUsuario",
  autenticacao.validarCabecalhoUsuario,
  function (req, res) {
    medidaController.buscarDadosDashboardPorUsuario(req, res);
  }
);

module.exports = router;
