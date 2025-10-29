import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteService } from '../../core/services/cliente.service';

@Component({
  selector: 'app-cliente-sacar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cliente-sacar.component.html',
  styleUrls: ['./cliente-sacar.component.css']
})
export class ClienteSacarComponent implements OnInit {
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

  sacar(): void {
    if (this.valor <= 0) {
      this.mensagem = 'Informe um valor válido';
      return;
    }

    this.clienteService.sacar(this.id, this.valor).subscribe({
      next: (data) => {
        this.mensagem = `Saque de R$ ${this.valor} realizado com sucesso. Saldo atual: R$ ${data.saldo}`;
        this.router.navigate(['/clientes']);
      },
      error: (err: any) => this.mensagem = err.error?.message || 'Erro ao realizar saque'
    });
  }
}
