import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteService } from '../../core/services/cliente.service';

@Component({
  selector: 'app-cliente-editar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cliente-editar.component.html',
  styleUrls: ['./cliente-editar.component.css']
})
export class ClienteEditarComponent implements OnInit {
  id!: number;
  cliente: any = {};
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

  salvar(): void {
    this.clienteService.updateCliente(this.id, this.cliente).subscribe({
      next: () => {
        this.mensagem = 'Cliente atualizado com sucesso';
        this.router.navigate(['/clientes']);
      },
      error: (err: any) => this.mensagem = err.error?.message || 'Erro ao atualizar cliente'
    });
  }
}
