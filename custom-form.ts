import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-custom-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './custom-form.html', // Pointing to your HTML file
  styleUrl: './custom-form.css'      // Pointing to your CSS file
})
export class CustomFormComponent {
  form!: FormGroup;
  games = ['Valorant', 'League of Legends', 'Dota 2', 'CS:GO', 'Overwatch 2'];
  successMessage = '';

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      gamertag: ['', [Validators.required, Validators.pattern(/^[a-zA-Z0-9_]+$/)]], // Only letters, numbers, underscore
      email: ['', [Validators.required, Validators.email]],
      game: ['', Validators.required],
      type: ['Solo', Validators.required],
      teamName: [''] // Optional by default
    });

    // Dynamic Logic: If "Team" is selected, make "Team Name" required
    this.form.get('type')?.valueChanges.subscribe(value => {
      const teamControl = this.form.get('teamName');
      if (value === 'Team') {
        teamControl?.setValidators([Validators.required]); // Add validator
      } else {
        teamControl?.clearValidators(); // Remove validator
      }
      teamControl?.updateValueAndValidity(); // Refresh state
    });
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Registration Data:', this.form.value);
      this.successMessage = 'GLHF! Registration Complete.';

      // Clear success message after 3 seconds
      setTimeout(() => {
        this.successMessage = '';
        this.form.reset({ type: 'Solo' }); // Reset form to defaults
      }, 3000);
    } else {
      this.form.markAllAsTouched(); // Show all errors if they try to force submit
    }
  }

  // Helper to show errors in HTML
  isInvalid(name: string) {
    const control = this.form.get(name);
    return control?.touched && control?.invalid;
  }
}
