var database = require("../database/config");

function vincularUsuarioSilo(fkUsuario, fkSilo, nivelAcesso, receberAlerta) {
  var instrucaoSql = `
    INSERT INTO usuario_silo (fkUsuario, fkSilo, nivelAcesso, receberAlerta)
    VALUES ('${fkUsuario}', '${fkSilo}', '${nivelAcesso}', '${receberAlerta}');
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function listarSilosPorUsuario(fkUsuario) {
  var instrucaoSql = `
    SELECT
      us.idUsuarioSilo,
      us.fkUsuario,
      us.fkSilo,
      us.nivelAcesso,
      us.receberAlerta,
      us.ativo,
      us.dataVinculo,
      s.nomeSilo,
      s.capacidadeMaximaVolume,
      s.statusSilo,
      s.fkEmpresa
    FROM usuario_silo us
    JOIN silo s ON s.idSilo = us.fkSilo
    WHERE us.fkUsuario = '${fkUsuario}'
      AND us.ativo = 1
    ORDER BY s.nomeSilo;
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

function desativarVinculo(idUsuarioSilo) {
  var instrucaoSql = `
    UPDATE usuario_silo
    SET ativo = 0
    WHERE idUsuarioSilo = '${idUsuarioSilo}';
  `;

  console.log("Executando a instrucao SQL: \n" + instrucaoSql);
  return database.executar(instrucaoSql);
}

module.exports = {
  vincularUsuarioSilo,
  listarSilosPorUsuario,
  desativarVinculo,
};
