# 🧭 ClientApp — Sistema de Gerenciamento de Clientes

**ClientApp** é uma aplicação web completa construída com **Angular (Front-end)** e **Node.js/Express (Back-end)**.  
O sistema permite autenticação via **JWT**, gerenciamento de clientes (CRUD), e operações bancárias simples como **depósito e saque**.

---

## 📚 Sumário

1. [Tecnologias Utilizadas](#-tecnologias-utilizadas)
2. [Arquitetura da Aplicação](#-arquitetura-da-aplicação)
3. [Fluxo de Login (com Diagrama)](#-fluxo-de-login-com-diagrama)
4. [Fluxo de CRUD de Clientes](#-fluxo-de-crud-de-clientes)
5. [Exemplos de Payloads e Respostas](#-exemplos-de-payloads-e-respostas)
6. [Guia de Uso do Front-end](#-guia-de-uso-do-front-end)
7. [Autenticação e Interceptores](#-autenticação-e-interceptores)
8. [Proteção de Rotas](#-proteção-de-rotas)
9. [Configuração de Ambiente](#-configuração-de-ambiente)
10. [Como Executar o Projeto](#-como-executar-o-projeto)
11. [Contato](#-contato)

---

## ⚙️ Tecnologias Utilizadas

**Front-end**
- Angular 16+
- TypeScript
- HTML5 / CSS3
- Lucide Angular Icons
- RxJS / HttpClient

**Back-end**
- Node.js / Express.js
- JWT (jsonwebtoken)
- SQLite ou outro banco configurável
- bcrypt para hashing de senha

---

## 🧩 Arquitetura da Aplicação

```
/case_itau_nodejs
│
├── server/                # Back-end Node.js
│   ├── routes/            # Rotas Express
│   ├── controllers/       # Lógica de negócios
│   ├── services/          # Acesso a dados
│   └── middlewares/       # Autenticação e tratamento de erros
│
└── web/                   # Front-end Angular
    ├── src/
    │   ├── app/
    │   │   ├── pages/     # Componentes de tela
    │   │   ├── core/      # Serviços, guards e interceptors
    │   │   ├── app.routes.ts
    │   │   └── app.component.ts
    │   ├── environments/
    │   └── main.ts
```

---

## 🔐 Fluxo de Login (com Diagrama)

```mermaid
sequenceDiagram
    participant U as Usuário
    participant FE as Front-end (Angular)
    participant BE as Back-end (Node.js)
    participant DB as Banco de Dados

    U->>FE: Digita email e senha
    FE->>BE: POST /auth/login {email, senha}
    BE->>DB: Valida credenciais
    DB-->>BE: Retorna usuário válido
    BE-->>FE: JWT + dados do usuário
    FE->>LocalStorage: Salva token
    FE->>U: Redireciona para /clientes
```

---

## 🧱 Fluxo de CRUD de Clientes

```mermaid
flowchart LR
    A[Login OK] --> B[ClientesComponent]
    B -->|GET /clientes| C[Lista de Clientes]
    C --> D{Ações}
    D -->|Editar| E[PUT /clientes/:id]
    D -->|Excluir| F[DELETE /clientes/:id]
    D -->|Depositar| G[PATCH /clientes/:id/depositar]
    D -->|Sacar| H[PATCH /clientes/:id/sacar]
```

---

## 📤 Exemplos de Payloads e Respostas

### 🔸 Login
**Requisição**
```json
POST /auth/login
{
  "email": "usuario@exemplo.com",
  "senha": "123456"
}
```

**Resposta de Sucesso**
```json
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR..."
  }
}
```

---

### 🔸 Criar Cliente
**Requisição**
```json
POST /clientes
Authorization: Bearer <JWT>

{
  "nome": "João Silva",
  "email": "joao@exemplo.com",
  "saldo": 1000
}
```

**Resposta**
```json
{
  "success": true,
  "message": "Cliente criado com sucesso",
  "data": {
    "id": 1,
    "nome": "João Silva",
    "email": "joao@exemplo.com",
    "saldo": 1000
  }
}
```

---

### 🔸 Depositar
**Requisição**
```json
PATCH /clientes/1/depositar
{
  "valor": 500
}
```

**Resposta**
```json
{
  "success": true,
  "message": "Depósito realizado",
  "data": { "saldo": 1500 }
}
```

---

### 🔸 Sacar
**Requisição**
```json
PATCH /clientes/1/sacar
{
  "valor": 200
}
```

**Resposta**
```json
{
  "success": true,
  "message": "Saque realizado",
  "data": { "saldo": 1300 }
}
```

---

## 🧭 Guia de Uso do Front-end

| Ação | Caminho | Descrição |
|------|----------|-----------|
| Login | `/login` | Autentica o usuário e gera token JWT |
| Listar Clientes | `/clientes` | Mostra todos os clientes cadastrados |
| Criar Cliente | `/clientes/criar` | Formulário de novo cliente |
| Editar Cliente | `/clientes/:id/editar` | Atualiza dados de cliente |
| Depositar | `/clientes/:id/depositar` | Adiciona valor ao saldo |
| Sacar | `/clientes/:id/sacar` | Remove valor do saldo |
| Logout | botão “Sair” | Remove token e volta ao login |

---

## 🛡️ Autenticação e Interceptores

O **TokenInterceptor** adiciona o JWT em cada requisição HTTP:

```typescript
req = req.clone({
  setHeaders: { Authorization: `Bearer ${token}` }
});
```

Se o token estiver ausente, o back-end retorna **401 Unauthorized**.

---

## 🚧 Proteção de Rotas

O `authGuard` impede o acesso de usuários não autenticados:

```typescript
{ path: 'clientes', component: ClientesComponent, canActivate: [authGuard] }
```

Caso o token seja inválido, o usuário é redirecionado para `/login`.

---

## ⚙️ Configuração de Ambiente

- **Desenvolvimento**
  ```ts
  export const environment = {
    production: false,
    apiBaseUrl: 'http://localhost:8080'
  };
  ```
- **Produção**
  ```ts
  export const environment = {
    production: true,
    apiBaseUrl: 'https://producao.api'
  };
  ```

---

## 🚀 Como Executar o Projeto

### 🔧 Back-end
```bash
cd server
npm install
npm run dev
```

### 💻 Front-end
```bash
cd web
npm install
ng serve
```

Acesse: [http://localhost:4200](http://localhost:4200)

---

## 🧠 Boas Práticas Implementadas

✅ Uso de `HttpInterceptor` para autenticação automática  
✅ Rotas protegidas com `authGuard`  
✅ Componentes Angular independentes (standalone)  
✅ Estrutura modular e escalável  
✅ Tratamento de erros consistente no front e back-end  
✅ Mensagens padronizadas de sucesso/erro

---

## 👨‍💻 Contato

**Desenvolvido por:** Marcos Galhardi  
📧 Email: marcos@example.com  
🌐 GitHub: [github.com/marcos](https://github.com/marcos)
