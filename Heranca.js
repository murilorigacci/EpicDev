class Personagem {
    #vida;

    constructor(vidaInicial) {
        this.#vida = vidaInicial;
    }

    receberDano(valor) {
        if (valor > 0) {
            this.#vida -= valor;

            if (this.#vida < 0) {
                this.#vida = 0;
            }
        }
    }

    exibirStatus() {
        const estado = this.#vida > 0 ? 'VIVO ' : 'DERROTADO ';
        console.log(`Status: ${estado}`);
        console.log(`Vida atual: ${this.#vida}`);
    }

    getVida() {
        return this.#vida;
    }
}

class Guerreiro extends Personagem {
    constructor(vidaInicial, forcaFisica) {
        super(vidaInicial);
        this.forcaFisica = forcaFisica;
    }

    atacar(alvo) {
        console.log('⚔️ Guerreiro atacando com força física!');
        alvo.receberDano(this.forcaFisica);
    }
}

class Mago extends Personagem {
    constructor(vidaInicial, poderMagico) {
        super(vidaInicial);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        console.log('🔮 Mago lançando feitiço!');
        alvo.receberDano(this.poderMagico);
    }
}

const guerreiro = new Guerreiro(120, 25);
const mago = new Mago(80, 40);

guerreiro.exibirStatus();
mago.exibirStatus();

mago.atacar(guerreiro);
guerreiro.exibirStatus();

guerreiro.atacar(mago);
mago.exibirStatus();
