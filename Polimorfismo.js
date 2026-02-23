class Personagem {
    #vida;

    constructor(vidaInicial, poderDeAtaque) {
        this.#vida = vidaInicial;
        this.poderDeAtaque = poderDeAtaque;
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
        const estado = this.#vida > 0 ? 'VIVO ' : 'DERROTADO    ';
        console.log(`Status: ${estado}`);
        console.log(`Vida atual: ${this.#vida}`);
    }

    getVida() {
        return this.#vida;
    }

    atacar(alvo) {
        console.log('Ataque básico!');
        alvo.receberDano(this.poderDeAtaque);
    }
}

class Guerreiro extends Personagem {
    constructor(vidaInicial, poderDeAtaque, forcaFisica) {
        super(vidaInicial, poderDeAtaque);
        this.forcaFisica = forcaFisica;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.forcaFisica;

        console.log('🗡️ O Guerreiro desfere um poderoso golpe de espada!');
        console.log(`Dano causado: ${dano}`);

        alvo.receberDano(dano);
    }
}

class Mago extends Personagem {
    constructor(vidaInicial, poderDeAtaque, poderMagico) {
        super(vidaInicial, poderDeAtaque);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.poderMagico * 2;

        console.log('✨ O Mago lança uma magia devastadora!');
        console.log(`Dano causado: ${dano}`);

        alvo.receberDano(dano);
    }
}

const guerreiro = new Guerreiro(150, 10, 20);
const mago = new Mago(100, 8, 15);

console.log('=== Status Inicial ===');
guerreiro.exibirStatus();
mago.exibirStatus();

console.log('\n=== Combate ===');

guerreiro.atacar(mago);
mago.exibirStatus();

mago.atacar(guerreiro);
guerreiro.exibirStatus();
