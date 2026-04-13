import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class TrianguloComponent {
  ladoA: number = 0;
  ladoB: number = 0;
  ladoC: number = 0;
  resultado: number | null = null;

  calcular() {
    if (this.ladoA > 0 && this.ladoB > 0 && this.ladoC > 0) {
      const triangulo = new TrianguloEscaleno('Triángulo', this.ladoA, this.ladoB, this.ladoC);
      this.resultado = triangulo.calcularPerimetro();
    } else {
      this.resultado = null;
    }
  }
}