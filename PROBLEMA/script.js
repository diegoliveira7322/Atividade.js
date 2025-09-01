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
