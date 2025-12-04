import { Component, EventEmitter, Output, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

export interface Pet {
  name: string;
  type: string;
  age: number;
  hasChip: boolean;
}

@Component({
  selector: 'app-pet-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="form-container">
      <h2>Registrar Mascota</h2>
      <form [formGroup]="petForm" (ngSubmit)="onSubmit()">
        
        <div class="form-group">
          <label for="name">Nombre</label>
          <input id="name" type="text" formControlName="name" placeholder="Ej. Firulais">
          @if (petForm.get('name')?.invalid && petForm.get('name')?.touched) {
            <div class="error-message">
              @if (petForm.get('name')?.hasError('required')) {
                <span>El nombre es obligatorio.</span>
              }
              @if (petForm.get('name')?.hasError('minlength')) {
                <span>Mínimo 2 caracteres.</span>
              }
            </div>
          }
        </div>

        <div class="form-group">
          <label for="type">Tipo</label>
          <select id="type" formControlName="type">
            <option value="" disabled>Selecciona un tipo</option>
            <option value="Perro">Perro</option>
            <option value="Gato">Gato</option>
            <option value="Hámster">Hámster</option>
            <option value="Otro">Otro</option>
          </select>
          @if (petForm.get('type')?.invalid && petForm.get('type')?.touched) {
            <div class="error-message">
              <span>El tipo es obligatorio.</span>
            </div>
          }
        </div>

        <div class="form-group">
          <label for="age">Edad</label>
          <input id="age" type="number" formControlName="age" placeholder="0">
          @if (petForm.get('age')?.invalid && petForm.get('age')?.touched) {
            <div class="error-message">
              @if (petForm.get('age')?.hasError('required')) {
                <span>La edad es obligatoria.</span>
              }
              @if (petForm.get('age')?.hasError('min')) {
                <span>La edad no puede ser negativa.</span>
              }
            </div>
          }
        </div>

        <div class="form-group checkbox-group">
          <label for="hasChip">
            <input id="hasChip" type="checkbox" formControlName="hasChip">
            ¿Tiene Chip?
          </label>
        </div>

        <button type="submit" [disabled]="petForm.invalid">Registrar</button>
      </form>
    </div>
  `,
  styles: [`
    .form-container {
      background-color: #fdf2f8; /* Pastel Pinkish */
      padding: 2rem;
      border-radius: 15px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      max-width: 400px;
      margin: 0 auto;
    }
    h2 {
      color: #831843; /* Darker pink for contrast */
      text-align: center;
      margin-bottom: 1.5rem;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      color: #500724;
      font-weight: 500;
    }
    input[type="text"],
    input[type="number"],
    select {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #fbcfe8;
      border-radius: 8px;
      background-color: white;
      font-size: 1rem;
      transition: border-color 0.3s;
    }
    input:focus, select:focus {
      outline: none;
      border-color: #db2777;
    }
    .checkbox-group label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
    }
    button {
      width: 100%;
      padding: 0.75rem;
      background-color: #f472b6;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
      transition: background-color 0.3s;
    }
    button:hover:not(:disabled) {
      background-color: #db2777;
    }
    button:disabled {
      background-color: #fbcfe8;
      cursor: not-allowed;
    }
    .error-message {
      color: #be123c;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    input.ng-invalid.ng-touched,
    select.ng-invalid.ng-touched {
      border-color: #be123c;
    }
  `]
})
export class PetFormComponent {
  @Output() petAdded = new EventEmitter<Pet>();

  private fb = inject(FormBuilder);

  petForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    type: ['', Validators.required],
    age: [0, [Validators.required, Validators.min(0)]],
    hasChip: [false]
  });

  onSubmit() {
    if (this.petForm.valid) {
      this.petAdded.emit(this.petForm.getRawValue());
      this.petForm.reset();
    }
  }
}
