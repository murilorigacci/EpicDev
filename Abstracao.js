class Personagem {
    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.vida = 100; // valor padrão
    }

    receberDano(valor) {
        if (valor > 0) {
            this.vida -= valor;

            if (this.vida < 0) {
                this.vida = 0;
            }

            console.log(`${this.nome} recebeu ${valor} de dano.`);
            console.log(`Vida atual: ${this.vida}`);
        }
    }
}

const personagem1 = new Personagem('Herói', 15);

personagem1.receberDano(20);
