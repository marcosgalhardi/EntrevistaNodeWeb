import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ClienteService } from '../../core/services/cliente.service';
import { AuthService } from '../../core/services/auth.service';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    LucideAngularModule
  ],
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css']
})

export class ClientesComponent implements OnInit {
  clientes: any[] = [];
  mensagem = '';
  usuarioNome = '';

  constructor(
    private clienteService: ClienteService,  
    public authService: AuthService) {}

  ngOnInit() {
    this.listar();

    // Pega nome do usuário do token
    const userInfo = this.authService.getUserInfo();
    if (userInfo && userInfo.nome) {
      this.usuarioNome = userInfo.nome;
    } else if (userInfo && userInfo.email) {
      this.usuarioNome = userInfo.email;
    }
  }

  listar() {
    this.clienteService.getClientes().subscribe({
      next: (data) => this.clientes = data.data || data,
      error: (err) => this.mensagem = err.error?.message || 'Erro ao carregar clientes'
    });
  }

  excluir(id: number) {
    if (confirm('Deseja realmente excluir este cliente?')) {
      this.clienteService.deleteCliente(id).subscribe({
        next: () => this.listar(),
        error: (err) => this.mensagem = err.error?.message || 'Erro ao excluir cliente'
      });
    }
  }
}
