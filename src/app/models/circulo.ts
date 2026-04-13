import { FiguraGeometrica } from './figura-geometrica';

export class Circulo extends FiguraGeometrica {
    constructor(nombre: string, public radio: number) {
        super(nombre);
    }

    calcularPerimetro(): number {
        return 2 * Math.PI * this.radio;
    }
}