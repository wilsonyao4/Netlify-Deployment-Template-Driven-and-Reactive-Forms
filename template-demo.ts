import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-demo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-demo.html',
  styleUrl: './template-demo.css',
})
export class TemplateDemo {
  title = 'Template Form'; // Changed from 'Pro Template Form'

  formData = {
    username: '',
    email: '',
    password: '',
    role: '',
    gender: '',
    status: '',
    comments: '',
    terms: false
  };

  submitted = false;

  onSubmit() {
    this.submitted = true;
    setTimeout(() => {
        alert("Form Submitted!");
        this.submitted = false;
    }, 500);
  }

  onReset(form: NgForm) {
    form.reset();
    this.submitted = false;
  }
}
