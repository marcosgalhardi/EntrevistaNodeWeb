import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ClienteService {
  private apiUrl = `${environment.apiBaseUrl}/clientes`;

  constructor(private http: HttpClient) {}

  // Listar todos os clientes
  getClientes(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // Obter cliente por ID
  getClienteById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Criar novo cliente
  createCliente(cliente: { nome: string; email: string }): Observable<any> {
    return this.http.post<any>(this.apiUrl, cliente);
  }

  // Atualizar cliente
  updateCliente(id: number, cliente: { nome: string; email: string }): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, cliente);
  }

  // Deletar cliente
  deleteCliente(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

  // Depositar valor no cliente
  depositar(id: string | number, valor: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${id}/depositar`, { valor });
  }

  // Sacar valor do cliente
  sacar(id: string | number, valor: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${id}/sacar`, { valor });
  }
}
