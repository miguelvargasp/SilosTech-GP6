const serialport = require("serialport");
const express = require("express");
const mysql = require("mysql2");

const SERIAL_BAUD_RATE = Number(process.env.SERIAL_BAUD_RATE || 9600);
const SERVIDOR_PORTA = Number(process.env.SERVIDOR_PORTA || 3300);
const HABILITAR_OPERACAO_INSERIR =
  (process.env.HABILITAR_OPERACAO_INSERIR || "true").toLowerCase() === "true";

const SENSOR_IDS = (process.env.SENSOR_IDS || "1,2,3")
  .split(",")
  .map((id) => Number(id.trim()))
  .filter((id) => Number.isInteger(id) && id > 0);

const DB_CONFIG = {
  host: process.env.DB_HOST || "10.18.32.252",
  user: process.env.DB_USER || "aluno",
  password: process.env.DB_PASSWORD || "Sptech#2024",
  database: process.env.DB_DATABASE || "db_silostech",
  port: Number(process.env.DB_PORT || 3307),
};

const valoresSensorDigital = [];
const app = express();
let poolBancoDados = null;
let arduinoConectado = null;
let tentativaReconexao = null;

function criarPoolBancoDados() {
  if (!poolBancoDados) {
    poolBancoDados = mysql.createPool(DB_CONFIG).promise();
  }

  return poolBancoDados;
}

async function inserirLeiturasBanco(valorLeitura) {
  if (!HABILITAR_OPERACAO_INSERIR || SENSOR_IDS.length === 0) {
    return;
  }

  try {
    const pool = criarPoolBancoDados();

    for (const fkSensor of SENSOR_IDS) {
      await pool.execute(
        "INSERT INTO leitura (valorLeitura, fkSensor) VALUES (?, ?)",
        [valorLeitura, fkSensor]
      );
      console.log("valor inserido no banco:", valorLeitura, "fkSensor:", fkSensor);
    }
  } catch (erro) {
    console.error("Falha ao inserir leitura no banco:", erro.code || erro.message);
  }
}

function agendarReconexao() {
  if (tentativaReconexao) {
    return;
  }

  tentativaReconexao = setTimeout(async () => {
    tentativaReconexao = null;
    await iniciarComunicacaoSerial();
  }, 3000);
}

async function iniciarComunicacaoSerial() {
  try {
    const portas = await serialport.SerialPort.list();
    const portaArduino = portas.find(
      (porta) => porta.vendorId == 2341 && porta.productId == 43
    );

    if (!portaArduino) {
      console.warn("Arduino não encontrado. Nova tentativa em 3 segundos.");
      agendarReconexao();
      return;
    }

    arduinoConectado = new serialport.SerialPort({
      path: portaArduino.path,
      baudRate: SERIAL_BAUD_RATE,
    });

    arduinoConectado.on("open", () => {
      console.log(
        `A leitura do arduino foi iniciada na porta ${portaArduino.path} utilizando Baud Rate de ${SERIAL_BAUD_RATE}`
      );
    });

    arduinoConectado.on("close", () => {
      console.warn("Conexão serial encerrada. Tentando reconectar...");
      arduinoConectado = null;
      agendarReconexao();
    });

    arduinoConectado.on("error", (mensagem) => {
      console.error("Erro no arduino:", mensagem.message || mensagem);
      arduinoConectado = null;
      agendarReconexao();
    });

    arduinoConectado
      .pipe(new serialport.ReadlineParser({ delimiter: "\r\n" }))
      .on("data", async (data) => {
        const valorRecebido = data.split(";")[0];
        const sensorDigital = Number.parseInt(valorRecebido, 10);

        if (Number.isNaN(sensorDigital)) {
          console.warn("Leitura inválida recebida do Arduino:", data);
          return;
        }

        valoresSensorDigital.push(sensorDigital);
        console.log("Leitura recebida:", sensorDigital);

        await inserirLeiturasBanco(sensorDigital);
      });
  } catch (erro) {
    console.error("Erro ao iniciar comunicação serial:", erro.message);
    agendarReconexao();
  }
}

function iniciarServidor() {
  app.use((request, response, next) => {
    response.header("Access-Control-Allow-Origin", "*");
    response.header("Access-Control-Allow-Headers", "Origin, Content-Type, Accept");
    next();
  });

  app.get("/sensores/digital", (_, response) => {
    return response.json(valoresSensorDigital);
  });

  app.listen(SERVIDOR_PORTA, () => {
    console.log(`API executada com sucesso na porta ${SERVIDOR_PORTA}`);
    console.log("SENSOR_IDS configurados:", SENSOR_IDS.join(", "));
  });
}

(async () => {
  iniciarServidor();
  await iniciarComunicacaoSerial();
})();
