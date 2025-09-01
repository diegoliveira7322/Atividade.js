class Sala {
    #capacidadeDeAlunos; // Atributo privado

    constructor(capacidade) {
        this.#capacidadeDeAlunos = capacidade;
    }

    // Método público para definir a capacidade, com regras de validação
    definirCapacidade(novaCapacidade) {
        if (novaCapacidade > 0 && novaCapacidade <= 100) {
            this.#capacidadeDeAlunos = novaCapacidade;
        } else {
            console.log("Capacidade inválida! Deve estar entre 1 e 100 alunos.");
        }
    }

    // Método para consultar a capacidade
    getCapacidade() {
        return this.#capacidadeDeAlunos;
    }
}
