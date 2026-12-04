DROP DATABASE IF EXISTS db_silostech;
CREATE DATABASE db_silostech;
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
    emailCliente VARCHAR(100) NOT NULL UNIQUE,
    telefoneCliente VARCHAR(20),
    senhaCliente VARCHAR(255) NOT NULL,
    statusCliente TINYINT NOT NULL DEFAULT 1,
    permissaoCliente TINYINT NOT NULL DEFAULT 0,
    fkEmpresa INT NOT NULL,
    CONSTRAINT fk_cliente_empresa FOREIGN KEY (fkEmpresa) REFERENCES empresa(idEmpresa),
    CONSTRAINT chk_permissao_cliente CHECK (permissaoCliente IN (0, 1, 2)),
    CONSTRAINT chk_email_cliente CHECK (emailCliente LIKE '%@%'),
    CONSTRAINT chk_status_cliente CHECK (statusCliente IN (0, 1))
);

CREATE TABLE silo (
    idSilo INT PRIMARY KEY AUTO_INCREMENT,
    nomeSilo VARCHAR(50) NOT NULL,
    capacidadeMaximaVolume DECIMAL(12, 2) NOT NULL,
    statusSilo TINYINT NOT NULL DEFAULT 1,
    fkEmpresa INT NOT NULL,
    CONSTRAINT fk_silo_empresa FOREIGN KEY (fkEmpresa) REFERENCES empresa(idEmpresa),
    CONSTRAINT chk_status_silo CHECK (statusSilo IN (0, 1))
);

CREATE TABLE sensor (
    idSensor INT PRIMARY KEY AUTO_INCREMENT,
    codigoSensor VARCHAR(50) UNIQUE,
    statusSensor TINYINT NOT NULL DEFAULT 1,
    fkSilo INT NOT NULL,
    CONSTRAINT fk_sensor_silo FOREIGN KEY (fkSilo) REFERENCES silo(idSilo),
    CONSTRAINT chk_status_sensor CHECK (statusSensor IN (0, 1))
);

CREATE TABLE leitura (
    idLeitura INT PRIMARY KEY AUTO_INCREMENT,
    dataHoraLeitura DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    valorLeitura DECIMAL(6, 2) NOT NULL,
    fkSensor INT NOT NULL,
    CONSTRAINT fk_leitura_sensor FOREIGN KEY (fkSensor) REFERENCES sensor(idSensor)
);

CREATE TABLE usuario_silo (
    idUsuarioSilo INT PRIMARY KEY AUTO_INCREMENT,
    fkUsuario INT NOT NULL,
    fkSilo INT NOT NULL,
    nivelAcesso TINYINT NOT NULL DEFAULT 0,
    receberAlerta TINYINT NOT NULL DEFAULT 1,
    ativo TINYINT NOT NULL DEFAULT 1,
    dataVinculo DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_usuario_silo_usuario FOREIGN KEY (fkUsuario) REFERENCES usuario(idCliente),
    CONSTRAINT fk_usuario_silo_silo FOREIGN KEY (fkSilo) REFERENCES silo(idSilo),
    CONSTRAINT unq_usuario_silo UNIQUE (fkUsuario, fkSilo),
    CONSTRAINT chk_usuario_silo_nivel CHECK (nivelAcesso IN (0, 1, 2)),
    CONSTRAINT chk_usuario_silo_alerta CHECK (receberAlerta IN (0, 1)),
    CONSTRAINT chk_usuario_silo_ativo CHECK (ativo IN (0, 1))
);

DROP VIEW IF EXISTS vw_historico_leituras_usuario;
CREATE VIEW vw_historico_leituras_usuario AS
SELECT
    us.fkUsuario,
    us.ativo AS ativoVinculo,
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
JOIN leitura l ON l.fkSensor = se.idSensor;

INSERT INTO empresa (razaoSocial, cnpjEmpresa) VALUES
('SilosTech Demo Ltda', '12345678000199');

INSERT INTO usuario (nomeCliente, emailCliente, telefoneCliente, senhaCliente, permissaoCliente, fkEmpresa) VALUES
('Gestor Demo', 'gestor@silostech.com.br', '(11)99999-0001', '123456', 2, 1),
('Operador Demo', 'operador@silostech.com.br', '(11)99999-0002', '123456', 1, 1);

INSERT INTO silo (nomeSilo, capacidadeMaximaVolume, fkEmpresa) VALUES
('Silo principal #01', 35.00, 1);

INSERT INTO sensor (codigoSensor, fkSilo) VALUES
('HC-SR04-001', 1),
('HC-SR04-002', 1),
('HC-SR04-003', 1);

INSERT INTO usuario_silo (fkUsuario, fkSilo, nivelAcesso, receberAlerta) VALUES
(1, 1, 2, 1),
(2, 1, 1, 1);

INSERT INTO leitura (dataHoraLeitura, valorLeitura, fkSensor) VALUES
(DATE_SUB(NOW(), INTERVAL 11 DAY), 132, 1),
(DATE_SUB(NOW(), INTERVAL 10 DAY), 118, 1),
(DATE_SUB(NOW(), INTERVAL 9 DAY), 110, 1),
(DATE_SUB(NOW(), INTERVAL 8 DAY), 150, 1),
(DATE_SUB(NOW(), INTERVAL 7 DAY), 168, 1),
(DATE_SUB(NOW(), INTERVAL 6 DAY), 190, 1),
(DATE_SUB(NOW(), INTERVAL 5 DAY), 205, 1),
(DATE_SUB(NOW(), INTERVAL 4 DAY), 220, 1),
(DATE_SUB(NOW(), INTERVAL 3 DAY), 185, 1),
(DATE_SUB(NOW(), INTERVAL 2 DAY), 172, 1),
(DATE_SUB(NOW(), INTERVAL 1 DAY), 160, 1),
(NOW(), 145, 1);
