var express = require("express");
var router = express.Router();

var siloController = require("../controllers/siloController");

router.post("/cadastrar", function (req, res) {
  siloController.cadastrar(req, res);
});

router.get("/empresa/:fkEmpresa", function (req, res) {
  siloController.listarPorEmpresa(req, res);
});

module.exports = router;
