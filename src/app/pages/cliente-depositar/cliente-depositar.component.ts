import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteService } from '../../core/services/cliente.service';

@Component({
  selector: 'app-cliente-depositar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cliente-depositar.component.html',
  styleUrls: ['./cliente-depositar.component.css']
})
export class ClienteDepositarComponent implements OnInit {
  id!: number;
  cliente: any = {};
  valor: number = 0;
  mensagem: string = '';

  constructor(
    public route: ActivatedRoute,
    public router: Router,
    private clienteService: ClienteService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.carregarCliente();
  }

  carregarCliente(): void {
    this.clienteService.getClienteById(this.id).subscribe({
      next: (data) => this.cliente = data.data || data,
      error: (err: any) => this.mensagem = err.error?.message || 'Erro ao carregar cliente'
    });
  }

  depositar(): void {
    if (this.valor <= 0) {
      this.mensagem = 'Informe um valor válido';
      return;
    }

    this.clienteService.depositar(this.id, this.valor).subscribe({
      next: () => {
        this.mensagem = `Depósito de R$ ${this.valor} realizado com sucesso`;
        this.router.navigate(['/clientes']);
      },
      error: (err: any) => this.mensagem = err.error?.message || 'Erro ao realizar depósito'
    });
  }
}
