import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ClienteService } from '../../core/services/cliente.service';

@Component({
  selector: 'app-cliente-criar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cliente-criar.component.html',
  styleUrls: ['./cliente-criar.component.css']
})
export class ClienteCriarComponent {
  cliente: any = { nome: '', email: '' };
  mensagem: string = '';

  constructor(
    private clienteService: ClienteService,
    public router: Router
  ) {}

  salvar(): void {
    this.clienteService.createCliente(this.cliente).subscribe({
      next: () => {
        this.mensagem = 'Cliente criado com sucesso';
        this.router.navigate(['/clientes']);
      },
      error: (err: any) => this.mensagem = err.error?.message || 'Erro ao criar cliente'
    });
  }
}
