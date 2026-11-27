var database = require("../database/config");

function cadastrarSilo(nomeSilo, capacidadeMaximaVolume, fkEmpresa) {
  var instrucaoSql = `
    INSERT INTO silo (nomeSilo, capacidadeMaximaVolume, fkEmpresa)
    VALUES ('${nomeSilo}', '${capacidadeMaximaVolume}', '${fkEmpresa}');
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function cadastrarSensor(fkSilo, codigoSensor) {
  var instrucaoSql = `
    INSERT INTO sensor (codigoSensor, fkSilo)
    VALUES ('${codigoSensor}', '${fkSilo}');
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function listarPorEmpresa(fkEmpresa) {
  var instrucaoSql = `
    SELECT idSilo, nomeSilo, capacidadeMaximaVolume, statusSilo, fkEmpresa
    FROM silo
    WHERE fkEmpresa = '${fkEmpresa}'
    ORDER BY idSilo DESC;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  cadastrarSilo,
  cadastrarSensor,
  listarPorEmpresa,
};
