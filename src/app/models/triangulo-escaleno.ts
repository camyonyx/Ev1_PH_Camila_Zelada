import { FiguraGeometrica } from './figura-geometrica';

export class TrianguloEscaleno extends FiguraGeometrica {
    constructor(
        nombre: string,
        public ladoA: number,
        public ladoB: number,
        public ladoC: number
    ) {
        super(nombre);
    }

    calcularPerimetro(): number {
        return this.ladoA + this.ladoB + this.ladoC;
    }
}