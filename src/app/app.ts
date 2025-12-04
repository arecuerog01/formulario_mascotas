import { Component } from '@angular/core';
import { PetFormComponent, Pet } from './pet-form/pet-form.component';
import { PetListComponent } from './pet-list/pet-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PetFormComponent, PetListComponent],
  template: `
    <div class="app-container">
      <header>
        <h1>🐾 Clínica Veterinaria "Huellitas" 🐾</h1>
      </header>
      
      <main>
        <app-pet-form (petAdded)="onPetAdded($event)"></app-pet-form>
        <app-pet-list [pets]="pets"></app-pet-list>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background-color: #f8fafc;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    header {
      background-color: #e0f2fe; /* Pastel Blue */
      padding: 2rem;
      text-align: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    }
    h1 {
      color: #0369a1;
      margin: 0;
      font-size: 2.5rem;
    }
    main {
      max-width: 1200px;
      margin: 2rem auto;
      padding: 0 1rem;
    }
  `]
})
export class App {
  pets: Pet[] = [];

  onPetAdded(pet: Pet) {
    this.pets.push(pet);
  }
}
