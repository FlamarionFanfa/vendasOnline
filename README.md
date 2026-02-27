# Sistema de Vendas Fullstack

Este projeto é um sistema de vendas com arquitetura cliente-servidor, utilizando Java com Spring Boot no backend e React com Vite no frontend.

## Tecnologias Utilizadas

### Backend
- Java 17
- Spring Boot 3
- Spring Security (JWT, BCrypt)
- Spring Data JPA
- PostgreSQL
- Swagger/OpenAPI
- Lombok

### Frontend
- React
- Vite
- Axios
- Context API
- React Router Dom

## Pré-requisitos

- Java 17+
- Maven 3.8+
- Node.js 18+
- PostgreSQL

## Configuração e Execução

### 1. Banco de Dados

Este projeto utiliza PostgreSQL. Você tem duas opções:

**Opção A: Usar PostgreSQL Local (Recomendado se já instalado)**
1. Certifique-se de que o serviço PostgreSQL esteja rodando na porta 5432.
2. Crie um banco de dados chamado `vendas_db`.
3. Edite o arquivo `backend/src/main/resources/application.properties` e atualize `spring.datasource.username` e `spring.datasource.password` com suas credenciais locais.

**Opção B: Usar Docker (Se instalado)**
Se você tiver o Docker instalado, pode subir o banco de dados com o comando:
```bash
docker-compose up -d
```

### 2. Backend

Navegue até a pasta `backend` e execute usando o Maven Wrapper:

```bash
# Windows
.\mvnw.cmd clean install
.\mvnw.cmd spring-boot:run

# Linux/Mac
./mvnw clean install
./mvnw spring-boot:run
```

A API estará disponível em `http://localhost:8080`.
A documentação Swagger estará em `http://localhost:8080/swagger-ui.html`.

### 3. Frontend

Navegue até a pasta `frontend` e execute:

```bash
npm install
npm run dev
```

O frontend estará disponível em `http://localhost:5173`.

## Funcionalidades

- **Cadastro de Usuário**: `/register`
- **Login**: `/login`
- **Dashboard**: Acesso protegido após login.

## Estrutura do Projeto

- `backend/`: Código fonte do servidor Java/Spring Boot.
- `frontend/`: Código fonte da interface React.

## Licença

MIT
