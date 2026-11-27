# DevLance

Plataforma para conectar **desenvolvedores** e **empresas** em projetos e vagas, no estilo freelancer. Projeto acadêmico em desenvolvimento.

> **Status:** em construção. O back-end tem modelo de dados e autenticação JWT; o front-end ainda não está integrado ao back-end (veja [Estado atual](#estado-atual)).

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Back-end | Java 21, Spring Boot 3.5, Spring Security (OAuth2 Resource Server / JWT), Spring Data JPA, Lombok |
| Banco de dados | MySQL |
| Front-end | React, Vite, React Router, Axios |

## O que já funciona

- Modelo de dados com JPA: `Usuario`, `Dev`, `Empresa`, `Projeto`, `Vaga`, `Proposta` e `Avaliacao`, com seus repositórios.
- Login em `POST /auth/login`, que devolve um **token JWT** assinado com chave RSA (expira em 5 minutos).
- Senhas armazenadas com **BCrypt**.
- Todas as rotas, exceto o login, exigem token válido.
- Criação automática de um usuário `dev` inicial na primeira execução, com a senha definida por variável de ambiente.
- Telas de front-end: página inicial, login, esqueci minha senha, termos de uso e listagem/criação de projetos.

## Estado atual

Itens que ainda faltam para a aplicação funcionar de ponta a ponta:

- [ ] Endpoints de projetos (`/api/projects`) que o front-end já chama.
- [ ] Alinhar a rota de login: o front chama `/login`, o back expõe `/auth/login`.
- [ ] Configurar proxy do Vite para o Spring Boot (o front usa a mesma origem).
- [ ] CRUD de vagas, propostas e avaliações.
- [ ] Controle de acesso por tipo de usuário (Dev x Empresa).

## Como executar

### Pré-requisitos
- JDK 21, Node.js 18+ e MySQL 8

### 1. Banco de dados
```sql
CREATE DATABASE devlance;
CREATE USER 'devlance'@'localhost' IDENTIFIED BY 'sua_senha';
GRANT ALL PRIVILEGES ON devlance.* TO 'devlance'@'localhost';
```

### 2. Chaves JWT (não ficam no repositório)
```bash
openssl genrsa -out app.key 2048
openssl rsa -in app.key -pubout -out src/main/resources/public_key.pem
openssl pkcs8 -topk8 -inform PEM -in app.key -out src/main/resources/private_key_pkcs8.pem -nocrypt
```

### 3. Variáveis de ambiente
A senha do banco e a do usuário inicial não ficam no código. Defina antes de rodar:

```bash
# Linux / macOS
export DB_PASSWORD=sua_senha
export DEVLANCE_DEV_PASSWORD=uma_senha_para_o_usuario_dev

# Windows (PowerShell)
$env:DB_PASSWORD="sua_senha"
$env:DEVLANCE_DEV_PASSWORD="uma_senha_para_o_usuario_dev"
```

### 4. Back-end
```bash
./mvnw spring-boot:run
```

### 5. Front-end
```bash
cd frontend1
npm install
npm run dev
```

## Estrutura

```
DevLance/
├── src/main/java/Devlance/
│   ├── config/        # segurança (JWT) e usuário inicial
│   ├── controller/    # login e geração de token
│   ├── entities/      # entidades JPA
│   └── repository/    # repositórios Spring Data
└── frontend1/frontend/src/
    ├── api/           # cliente Axios
    ├── paginas/       # telas React
    └── css/
```


**Carlos Augusto Lima da Silva** — [github.com/carlosaugusto-07](https://github.com/carlosaugusto-07)
