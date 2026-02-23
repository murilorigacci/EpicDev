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
        if (this.#vida > 0) {
            console.log('Personagem está VIVO ');
        } else {
            console.log('Personagem está DERROTADO ');
        }

        console.log('Vida atual:', this.#vida);
    }
}

const heroi = new Personagem(100);

heroi.exibirStatus();
heroi.receberDano(30);
heroi.exibirStatus();
heroi.receberDano(100);
heroi.exibirStatus();
