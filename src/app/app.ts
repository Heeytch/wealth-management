import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule], // Necessario per usare funzionalità come il ciclo *ngFor
  template: `
    <div class="container">
      <header>
        <h1>{{ titolo }}</h1>
        <p class="sottotitolo">Il tuo patrimonio netto aggiornato in tempo reale</p>
        <div class="totale-box">
          <h2 class="totale">Totale: {{ calcolaTotale() }} €</h2>
        </div>
      </header>

      <main>
        <h3>Le tue risorse:</h3>
        
        <div class="grid">
          <!-- Questo è il "Data Binding" in azione: Angular ripete questo blocco per ogni elemento nell'array -->
          <div *ngFor="let risorsa of risorse" class="card">
            <div class="card-header">
              <strong>{{ risorsa.nome }}</strong>
              <span class="badge">{{ risorsa.tipo }}</span>
            </div>
            <div class="card-body">
              <span class="price">{{ risorsa.valore }} €</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    :host { display: block; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f7f6; min-height: 100vh; }
    .container { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
    
    header { text-align: center; margin-bottom: 50px; }
    h1 { color: #1e293b; font-size: 2.8rem; margin-bottom: 5px; }
    .sottotitolo { color: #64748b; font-size: 1.1rem; margin-top: 0; }
    
    .totale-box { background: linear-gradient(135deg, #10b981 0%, #059669 100%); display: inline-block; padding: 15px 40px; border-radius: 50px; margin-top: 20px; box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.3); }
    .totale { color: white; font-size: 2.2rem; margin: 0; }
    
    h3 { color: #334155; font-size: 1.5rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-bottom: 20px; }
    
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
    
    .card { background: white; border-radius: 16px; padding: 20px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0; transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .card:hover { transform: translateY(-5px); box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1); }
    
    .card-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
    .card-header strong { color: #0f172a; font-size: 1.1rem; }
    
    .badge { background: #e0f2fe; color: #0284c7; padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: bold; text-transform: uppercase; letter-spacing: 0.5px; }
    .price { font-size: 1.8rem; color: #0f172a; font-weight: bold; }
  `]
})
export class App {
  // 1. Definisco le variabili (I Dati)
  titolo = 'Dashboard Wealth Management';

  // Array di oggetti che rappresenta il tuo portafoglio
  risorse = [
    { nome: 'Conto Corrente', valore: 15400, tipo: 'Liquidità' },
    { nome: 'ETF S&P 500', valore: 24000, tipo: 'Investimenti' },
    { nome: 'BTP Italia', valore: 10000, tipo: 'Obbligazioni' },
    { nome: 'Fondo Emergenza', valore: 5000, tipo: 'Risparmio' }
  ];

  // 2. Definisco la logica (I Metodi)
  calcolaTotale() {
    // La funzione reduce somma tutti i "valori" dell'array risorse
    return this.risorse.reduce((totale, risorsa) => totale + risorsa.valore, 0);
  }
}