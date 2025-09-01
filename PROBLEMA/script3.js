// Classe mãe: Sensor
class Sensor {
    constructor(idSensor) {
        this.idSensor = idSensor;
        this.status = 'ativo';
        this.valorAtual = null;
    }

    lerValor() {
        return this.valorAtual;
    }

    verificarStatus() {
        return this.status;
    }

    // Método gerarAlerta será sobrescrito pelas classes filhas
    gerarAlerta() {
        console.log("Alerta geral! Verifique o sensor.");
    }
}

// Classe filha 1: SensorDeFumaca
class SensorDeFumaca extends Sensor {
    constructor(idSensor) {
        super(idSensor);
    }

    gerarAlerta() {
        console.log("🚨 Alerta de Fumaça! Acionando alarme de incêndio.");
    }
}

// Classe filha 2: SensorDePresenca
class SensorDePresenca extends Sensor {
    constructor(idSensor) {
        super(idSensor);
    }

    gerarAlerta() {
        console.log("👤 Presença detectada! Acendendo luzes e registrando entrada.");
    }
}

// Testando o polimorfismo
let sensorDeFumaca = new SensorDeFumaca(1);
sensorDeFumaca.gerarAlerta(); // Alerta de Fumaça

let sensorDePresenca = new SensorDePresenca(2);
sensorDePresenca.gerarAlerta(); // Presença detectada
