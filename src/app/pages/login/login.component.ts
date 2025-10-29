import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  senha = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/clientes']);
    }
  }

  onSubmit() {
    this.authService.login(this.email, this.senha).subscribe({
      next: () => this.router.navigate(['/clientes']),
      error: (err) => {
        this.errorMessage = err.error?.message || 'Falha no login. Verifique suas credenciais.';
      }
    });
  }
}
