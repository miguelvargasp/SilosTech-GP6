var medidaModel = require("../models/medidaModel");

var ALTURA_REFERENCIA_CM = 400;
var CAPACIDADE_REFERENCIA_TON = 35;
var PRECO_TONELADA_SOJA = 2150;

function calcularOcupacaoPercentual(valorLeitura) {
  return ((ALTURA_REFERENCIA_CM - valorLeitura) / ALTURA_REFERENCIA_CM) * 100;
}

function calcularEstoqueTon(valorLeitura) {
  return ((ALTURA_REFERENCIA_CM - valorLeitura) / ALTURA_REFERENCIA_CM) * CAPACIDADE_REFERENCIA_TON;
}

function classificarNivel(ocupacaoPercentual) {
  if (ocupacaoPercentual < 40) {
    return "Risco";
  }

  if (ocupacaoPercentual <= 80) {
    return "Normal";
  }

  return "Atenção";
}

function normalizarPercentual(valor) {
  if (valor < 0) {
    return 0;
  }

  if (valor > 100) {
    return 100;
  }

  return valor;
}

function buscarUltimasMedidasPorSilo(req, res) {
  var idSilo = req.params.idSilo;
  var limiteLinhas = Number(req.query.limite || 7);

  if (idSilo == undefined) {
    res.status(400).send("idSilo está undefined!");
    return;
  }

  medidaModel
    .buscarUltimasMedidasPorSilo(idSilo, limiteLinhas)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    })
    .catch(function (erro) {
      console.log(erro);
      res.status(500).json(erro.sqlMessage || erro.message);
    });
}

function buscarMedidaTempoRealPorSensor(req, res) {
  var idSensor = req.params.idSensor;

  if (idSensor == undefined) {
    res.status(400).send("idSensor está undefined!");
    return;
  }

  medidaModel
    .buscarMedidaTempoRealPorSensor(idSensor)
    .then(function (resultado) {
      if (resultado.length > 0) {
        res.status(200).json(resultado[0]);
      } else {
        res.status(204).send("Nenhum resultado encontrado!");
      }
    })
    .catch(function (erro) {
      console.log(erro);
      res.status(500).json(erro.sqlMessage || erro.message);
    });
}

function buscarDadosDashboardPorUsuario(req, res) {
  var fkUsuario = req.params.fkUsuario;
  var periodo = Number(req.query.periodo || 12);
  var limiteLinhas = periodo === 7 ? 7 : 12;

  if (req.idUsuarioAutenticado && req.idUsuarioAutenticado !== Number(fkUsuario)) {
    res.status(403).send("Usuário não autorizado para consultar este recurso.");
    return;
  }

  medidaModel
    .buscarHistoricoPorUsuario(fkUsuario, limiteLinhas)
    .then(function (resultado) {
      if (resultado.length === 0) {
        res.status(204).send("Nenhum resultado encontrado!");
        return;
      }

      var historico = resultado.map(function (item) {
        var ocupacao = normalizarPercentual(calcularOcupacaoPercentual(Number(item.valorLeitura)));

        return {
          idLeitura: item.idLeitura,
          valorLeitura: Number(item.valorLeitura),
          dataHoraLeitura: item.dataHoraLeitura,
          momentoGrafico: item.momentoGrafico,
          ocupacaoPercentual: Number(ocupacao.toFixed(2)),
          estoqueTon: Number(calcularEstoqueTon(Number(item.valorLeitura)).toFixed(2)),
        };
      });

      var ultimaLeitura = resultado[resultado.length - 1];
      var ocupacaoAtual = normalizarPercentual(calcularOcupacaoPercentual(Number(ultimaLeitura.valorLeitura)));
      var estoqueAtualTon = calcularEstoqueTon(Number(ultimaLeitura.valorLeitura));
      var estoqueAtualAjustado = estoqueAtualTon < 0 ? 0 : estoqueAtualTon;
      var espacoDisponivel = CAPACIDADE_REFERENCIA_TON - estoqueAtualAjustado;
      var menorOcupacao = historico.reduce(function (menor, item) {
        return item.ocupacaoPercentual < menor ? item.ocupacaoPercentual : menor;
      }, historico[0].ocupacaoPercentual);

      res.status(200).json({
        periodo: limiteLinhas,
        silo: {
          idSilo: ultimaLeitura.idSilo,
          nomeSilo: ultimaLeitura.nomeSilo,
          statusSilo: Number(ultimaLeitura.statusSilo),
          razaoSocial: ultimaLeitura.razaoSocial,
          capacidadeTotalTon: CAPACIDADE_REFERENCIA_TON,
        },
        kpis: {
          estoqueAtualTon: Number(estoqueAtualAjustado.toFixed(2)),
          capacidadeOcupadaPercentual: Number(ocupacaoAtual.toFixed(2)),
          valorMonetario: Number((estoqueAtualAjustado * PRECO_TONELADA_SOJA).toFixed(2)),
          mediaMinimaPercentual: Number(menorOcupacao.toFixed(2)),
          capacidadeUtilizadaTon: Number(estoqueAtualAjustado.toFixed(2)),
          espacoDisponivelTon: Number((espacoDisponivel < 0 ? 0 : espacoDisponivel).toFixed(2)),
          statusSilo: Number(ultimaLeitura.statusSilo),
          nivelOcupacao: classificarNivel(ocupacaoAtual),
        },
        historico: historico,
      });
    })
    .catch(function (erro) {
      console.log(erro);
      res.status(500).json(erro.sqlMessage || erro.message);
    });
}

module.exports = {
  buscarUltimasMedidasPorSilo,
  buscarMedidaTempoRealPorSensor,
  buscarDadosDashboardPorUsuario,
};
