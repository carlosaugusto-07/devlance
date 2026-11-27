# DevLance

A platform that connects **developers** and **companies** through projects and job openings, freelancer style. Academic project, work in progress.

> **Status:** under construction. The back end has the data model and JWT authentication; the front end is not yet connected to the back end (see [Current state](#current-state)).

## Tech stack

| Layer | Technologies |
|---|---|
| Back end | Java 21, Spring Boot 3.5, Spring Security (OAuth2 Resource Server / JWT), Spring Data JPA, Lombok |
| Database | MySQL |
| Front end | React, Vite, React Router, Axios |

## What already works

- JPA data model: `Usuario`, `Dev`, `Empresa`, `Projeto`, `Vaga`, `Proposta` and `Avaliacao`, with their repositories.
- Login at `POST /auth/login`, which returns a **JWT** signed with an RSA key (expires in 5 minutes).
- Passwords stored with **BCrypt**.
- Every route except login requires a valid token.
- An initial `dev` user is created automatically on first run, with its password set through an environment variable.
- Front-end screens: home page, login, forgot password, terms of use, and project listing/creation.

## Current state

Items still missing for the application to work end to end:

- [ ] Project endpoints (`/api/projects`) that the front end already calls.
- [ ] Align the login route: the front end calls `/login`, the back end exposes `/auth/login`.
- [ ] Configure a Vite proxy to Spring Boot (the front end uses the same origin).
- [ ] CRUD for job openings, proposals and reviews.
- [ ] Access control by user type (Dev vs. Company).

## Getting started

### Prerequisites
- JDK 21, Node.js 18+ and MySQL 8

### 1. Database
```sql
CREATE DATABASE devlance;
CREATE USER 'devlance'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON devlance.* TO 'devlance'@'localhost';
```

### 2. JWT keys (not stored in the repository)
```bash
openssl genrsa -out app.key 2048
openssl rsa -in app.key -pubout -out src/main/resources/public_key.pem
openssl pkcs8 -topk8 -inform PEM -in app.key -out src/main/resources/private_key_pkcs8.pem -nocrypt
```

### 3. Environment variables
The database password and the initial user's password are not stored in the code. Set them before running:

```bash
# Linux / macOS
export DB_PASSWORD=your_password
export DEVLANCE_DEV_PASSWORD=a_password_for_the_dev_user

# Windows (PowerShell)
$env:DB_PASSWORD="your_password"
$env:DEVLANCE_DEV_PASSWORD="a_password_for_the_dev_user"
```

### 4. Back end
```bash
./mvnw spring-boot:run
```

### 5. Front end
```bash
cd frontend1
npm install
npm run dev
```

## Project structure

```
DevLance/
├── src/main/java/Devlance/
│   ├── config/        # security (JWT) and initial user
│   ├── controller/    # login and token generation
│   ├── entities/      # JPA entities
│   └── repository/    # Spring Data repositories
└── frontend1/frontend/src/
    ├── api/           # Axios client
    ├── paginas/       # React pages
    └── css/
```

## Author

**Carlos Augusto Lima da Silva** — [github.com/carlosaugusto-07](https://github.com/carlosaugusto-07)
