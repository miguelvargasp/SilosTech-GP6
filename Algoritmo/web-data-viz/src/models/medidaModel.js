var database = require("../database/config");

function buscarUltimasMedidasPorSilo(idSilo, limiteLinhas) {
  var instrucaoSql = `
    SELECT
      l.idLeitura,
      l.valorLeitura,
      l.dataHoraLeitura,
      DATE_FORMAT(l.dataHoraLeitura, '%d/%m %H:%i') AS momentoGrafico,
      s.idSilo,
      s.nomeSilo,
      s.capacidadeMaximaVolume,
      se.idSensor
    FROM leitura l
    JOIN sensor se ON se.idSensor = l.fkSensor
    JOIN silo s ON s.idSilo = se.fkSilo
    WHERE s.idSilo = '${idSilo}'
    ORDER BY l.dataHoraLeitura DESC
    LIMIT ${limiteLinhas};
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarMedidaTempoRealPorSensor(idSensor) {
  var instrucaoSql = `
    SELECT
      l.idLeitura,
      l.valorLeitura,
      l.dataHoraLeitura,
      DATE_FORMAT(l.dataHoraLeitura, '%d/%m %H:%i:%s') AS momentoGrafico,
      l.fkSensor
    FROM leitura l
    WHERE l.fkSensor = '${idSensor}'
    ORDER BY l.dataHoraLeitura DESC
    LIMIT 1;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function buscarHistoricoPorUsuario(fkUsuario, limiteLinhas) {
  var instrucaoSql = `
    SELECT *
    FROM (
      SELECT
        l.idLeitura,
        l.valorLeitura,
        l.dataHoraLeitura,
        DATE_FORMAT(l.dataHoraLeitura, '%d/%m') AS momentoGrafico,
        s.idSilo,
        s.nomeSilo,
        s.capacidadeMaximaVolume,
        s.statusSilo,
        e.razaoSocial,
        se.idSensor
      FROM usuario_silo us
      JOIN silo s ON s.idSilo = us.fkSilo
      JOIN empresa e ON e.idEmpresa = s.fkEmpresa
      JOIN sensor se ON se.fkSilo = s.idSilo
      JOIN leitura l ON l.fkSensor = se.idSensor
      WHERE us.fkUsuario = '${fkUsuario}'
        AND us.ativo = 1
      ORDER BY l.dataHoraLeitura DESC
      LIMIT ${limiteLinhas}
    ) historico
    ORDER BY historico.dataHoraLeitura ASC;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  buscarUltimasMedidasPorSilo,
  buscarMedidaTempoRealPorSensor,
  buscarHistoricoPorUsuario,
};
