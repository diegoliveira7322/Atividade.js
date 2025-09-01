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
}

// Classe filha 1: SensorDeTemperatura
class SensorDeTemperatura extends Sensor {
    constructor(idSensor, unidadeMedida) {
        super(idSensor);
        this.unidadeMedida = unidadeMedida; // Atributo exclusivo
    }
}

// Classe filha 2: SensorDePresenca
class SensorDePresenca extends Sensor {
    constructor(idSensor, alcanceDeteccao) {
        super(idSensor);
        this.alcanceDeteccao = alcanceDeteccao; // Atributo exclusivo
    }
}
