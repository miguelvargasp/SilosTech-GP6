create database db_silostech;
USE db_silostech;

CREATE TABLE empresa (
    idEmpresa INT PRIMARY KEY AUTO_INCREMENT,
    razaoSocial VARCHAR(100) NOT NULL,
    cnpjEmpresa CHAR(14) NOT NULL UNIQUE,
    dataCadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
    statusEmpresa TINYINT NOT NULL DEFAULT 1,

    CONSTRAINT chk_status_empresa CHECK (statusEmpresa IN (0, 1))
);

CREATE TABLE usuario (
    idCliente INT PRIMARY KEY AUTO_INCREMENT,
    nomeCliente VARCHAR(100) NOT NULL,
    emailCliente VARCHAR(100) UNIQUE,
    telefoneCliente VARCHAR(20),
    senhaCliente VARCHAR(255) NOT NULL,
    statusCliente TINYINT NOT NULL DEFAULT 1,
    permissaoCliente TINYINT NOT NULL DEFAULT 0,   
    fkEmpresa INT,
    CONSTRAINT fk_cliente_empresa FOREIGN KEY (fkEmpresa) REFERENCES empresa(idEmpresa),
    CONSTRAINT chk_permissao_cliente CHECK (permissaoCliente IN (0, 1, 2)),
    CONSTRAINT chk_email_cliente CHECK (emailCliente LIKE '%@%'),
    CONSTRAINT chk_status_cliente CHECK (statusCliente IN (0, 1))
);

CREATE TABLE silo (
    idSilo INT PRIMARY KEY AUTO_INCREMENT,
    nomeSilo VARCHAR(50) NOT NULL,
    capacidadeMaximaVolume DECIMAL(12,2) NOT NULL,
    statusSilo TINYINT NOT NULL DEFAULT 1,
    fkEmpresa INT NOT NULL,
    CONSTRAINT fk_silo_empresa FOREIGN KEY (fkEmpresa) REFERENCES empresa(idEmpresa),
    CONSTRAINT chk_status_silo CHECK (statusSilo IN (0, 1))
);

CREATE TABLE sensor (
    idSensor INT PRIMARY KEY AUTO_INCREMENT,
    statusSensor TINYINT NOT NULL DEFAULT 1,
    fkSilo INT,
    CONSTRAINT fk_sensor_silo FOREIGN KEY (fkSilo) REFERENCES silo(idSilo),
    CONSTRAINT chk_status_sensor CHECK (statusSensor IN (0, 1))
);

drop table sensor;

CREATE TABLE leitura (
    idLeitura INT PRIMARY KEY AUTO_INCREMENT,
    dataHoraLeitura DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    valorLeitura DECIMAL(6,2) NOT NULL,  
    fkSensor INT,
    CONSTRAINT fk_leitura_sensor FOREIGN KEY (fkSensor) REFERENCES sensor(idSensor)
);

SELECT e.nomeEmpresa AS empresa,
       l.nomeLocal AS local,
       s.nomeSilo AS silo,
       se.idSensor AS sensor,
       le.valorLeitura AS valor,
       le.dataHoraLeitura AS data_hora
FROM leitura le
JOIN sensor se ON le.fkSensor = se.idSensor
JOIN silo s ON se.fkSilo = s.idSilo
JOIN locais l ON s.fkLocal = l.idLocal
JOIN empresa e ON l.fkEmpresa = e.idEmpresa
ORDER BY le.dataHoraLeitura DESC;

select * from usuario;

drop table usuario;

select * from sensor;

select * from sensor join leitura on fkSensor = idSensor where dataHoraLeitura = '2026-10-23 13:12:44';

select * from leitura order by valorLeitura desc;

select * from leitura;

SELECT
  valorLeitura,
  fkSensor,
  CASE
    WHEN valorLeitura < 80 THEN 'Alto - Acima de 80%'
    WHEN valorLeitura BETWEEN 80 AND 240 THEN 'Normal - Entre 40% a 80%'
    ELSE 'Baixa - Abaixo de 40%'
  END AS metrica
FROM leitura;
