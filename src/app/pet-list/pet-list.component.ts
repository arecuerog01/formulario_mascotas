import { Component, Input } from '@angular/core';
import { Pet } from '../pet-form/pet-form.component';

@Component({
    selector: 'app-pet-list',
    standalone: true,
    imports: [],
    template: `
    <div class="list-container">
      <h3>Mascotas Registradas</h3>
      @if (pets.length === 0) {
        <p class="empty-message">No hay mascotas registradas aún.</p>
      } @else {
        <div class="cards-grid">
          @for (pet of pets; track $index) {
            <div class="pet-card">
              <div class="card-header">
                <span class="pet-name">{{ pet.name }}</span>
                <span class="pet-type badge">{{ pet.type }}</span>
              </div>
              <div class="card-body">
                <p><strong>Edad:</strong> {{ pet.age }} años</p>
                <p><strong>Chip:</strong> 
                  @if (pet.hasChip) {
                    <span class="chip-yes">Sí</span>
                  } @else {
                    <span class="chip-no">No</span>
                  }
                </p>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
    styles: [`
    .list-container {
      margin-top: 2rem;
      padding: 1rem;
    }
    h3 {
      color: #1e3a8a; /* Dark Blue */
      text-align: center;
      margin-bottom: 1.5rem;
    }
    .empty-message {
      text-align: center;
      color: #64748b;
      font-style: italic;
    }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    .pet-card {
      background-color: #ecfeff; /* Pastel Cyan */
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
      border: 1px solid #cffafe;
      transition: transform 0.2s;
    }
    .pet-card:hover {
      transform: translateY(-2px);
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      border-bottom: 2px solid #a5f3fc;
      padding-bottom: 0.5rem;
    }
    .pet-name {
      font-size: 1.25rem;
      font-weight: bold;
      color: #164e63;
    }
    .badge {
      background-color: #cffafe;
      color: #0891b2;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      font-size: 0.875rem;
      font-weight: 600;
    }
    .card-body p {
      margin: 0.5rem 0;
      color: #334155;
    }
    .chip-yes {
      color: #059669;
      font-weight: bold;
    }
    .chip-no {
      color: #dc2626;
      font-weight: bold;
    }
  `]
})
export class PetListComponent {
    @Input() pets: Pet[] = [];
}
