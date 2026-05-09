# Fake API

API REST para geração de dados fictícios em português brasileiro, útil para desenvolvimento e testes de front-end.

## Tecnologias

- [Fastify](https://fastify.dev/) — framework web
- [@faker-js/faker](https://fakerjs.dev/) — geração de dados fake com locale `pt_BR`
- [@fastify/cors](https://github.com/fastify/fastify-cors) — suporte a CORS

## Instalação

```bash
npm install
```

## Execução

```bash
# produção
npm start

# desenvolvimento (com hot reload)
npm run dev
```

A API estará disponível em `http://localhost:3000`.  
A porta pode ser configurada pela variável de ambiente `PORT`.

## Endpoints

### Health check

| Método | Rota      | Descrição                     |
|--------|-----------|-------------------------------|
| GET    | `/health` | Retorna status e timestamp    |

**Resposta:**
```json
{
  "status": "ok",
  "timestamp": "2026-05-09T12:00:00.000Z"
}
```

---

### Usuários — `GET /fake/users`

| Parâmetro | Tipo    | Padrão | Mínimo | Máximo |
|-----------|---------|--------|--------|--------|
| `count`   | integer | 10     | 1      | 100    |

**Resposta:**
```json
[
  {
    "id": "uuid",
    "nome": "João Silva",
    "email": "joao@email.com",
    "telefone": "(11) 91234-5678",
    "dataNascimento": "1990-05-15",
    "endereco": {
      "logradouro": "Rua das Flores, 42",
      "cidade": "São Paulo",
      "estado": "São Paulo",
      "cep": "01310-000"
    }
  }
]
```

---

### Empresas — `GET /fake/companies`

| Parâmetro | Tipo    | Padrão | Mínimo | Máximo |
|-----------|---------|--------|--------|--------|
| `count`   | integer | 10     | 1      | 100    |

**Resposta:**
```json
[
  {
    "id": "uuid",
    "nome": "Tech Solutions Ltda",
    "setor": "inovação estratégica integrada",
    "telefone": "(21) 3456-7890",
    "localizacao": {
      "cidade": "Rio de Janeiro",
      "estado": "Rio de Janeiro"
    }
  }
]
```

---

### Produtos — `GET /fake/products`

| Parâmetro | Tipo    | Padrão | Mínimo | Máximo |
|-----------|---------|--------|--------|--------|
| `count`   | integer | 10     | 1      | 100    |

**Resposta:**
```json
[
  {
    "id": "uuid",
    "nome": "Teclado Mecânico Pro",
    "descricao": "Descrição do produto...",
    "preco": 299.99,
    "categoria": "Eletrônicos"
  }
]
```

---

### Endereços — `GET /fake/addresses`

| Parâmetro | Tipo    | Padrão | Mínimo | Máximo |
|-----------|---------|--------|--------|--------|
| `count`   | integer | 10     | 1      | 100    |

**Resposta:**
```json
[
  {
    "id": "uuid",
    "logradouro": "Rua das Palmeiras",
    "numero": "123",
    "bairro": "Apto 45",
    "cidade": "Curitiba",
    "estado": "Paraná",
    "cep": "80010-000"
  }
]
```

---

## Estrutura do projeto

```
src/
├── index.js              # ponto de entrada
├── app.js                # configuração do Fastify e registro de rotas
├── config.js             # variáveis de configuração (PORT)
├── routes/
│   ├── health.js         # rota /health
│   └── fake/
│       ├── users.js      # rota /fake/users
│       ├── companies.js  # rota /fake/companies
│       ├── products.js   # rota /fake/products
│       └── addresses.js  # rota /fake/addresses
└── services/
    └── fakerService.js   # funções de geração de dados fake
```

## Exemplos de uso

O arquivo [routes.http](routes.http) contém exemplos prontos para uso com a extensão [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) do VS Code.

```http
GET http://localhost:3000/fake/users?count=5
GET http://localhost:3000/fake/companies?count=3
GET http://localhost:3000/fake/products?count=10
GET http://localhost:3000/fake/addresses?count=5
```
