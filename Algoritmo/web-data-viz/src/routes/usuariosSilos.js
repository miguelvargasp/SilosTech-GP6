var express = require("express");
var router = express.Router();

var usuarioSiloController = require("../controllers/usuarioSiloController");
var autenticacao = require("../middlewares/autenticacao");

router.post("/vincular", function (req, res) {
  usuarioSiloController.vincular(req, res);
});

router.get(
  "/usuario/:fkUsuario",
  autenticacao.validarCabecalhoUsuario,
  function (req, res) {
    usuarioSiloController.listarPorUsuario(req, res);
  }
);

router.put("/desativar/:idUsuarioSilo", function (req, res) {
  usuarioSiloController.removerVinculo(req, res);
});

module.exports = router;
