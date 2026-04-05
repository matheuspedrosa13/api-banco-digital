# API Banco Digital

API REST de banco digital desenvolvida com **Spring Boot 3** e **Java 21**.

## Funcionalidades

- Abertura de contas (Corrente / Poupança)
- Depósito, Saque e Transferência entre contas
- Extrato de transações por conta
- Validação de CPF duplicado
- Tratamento de erros global com respostas padronizadas
- Documentação Swagger/OpenAPI integrada

## Tecnologias

- Java 21
- Spring Boot 3.2
- Spring Data JPA
- H2 Database (in-memory)
- Bean Validation
- SpringDoc OpenAPI (Swagger UI)

## Como rodar

```bash
./mvnw spring-boot:run
```

- API: http://localhost:8080
- Swagger: http://localhost:8080/swagger-ui.html
- H2 Console: http://localhost:8080/h2-console
- Frontend: abrir `frontend/index.html` no browser

## Endpoints principais

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/api/v1/contas` | Criar conta |
| GET | `/api/v1/contas` | Listar contas |
| GET | `/api/v1/contas/{numero}` | Buscar conta |
| POST | `/api/v1/contas/{numero}/depositar` | Depositar |
| POST | `/api/v1/contas/{numero}/sacar` | Sacar |
| POST | `/api/v1/contas/{numero}/transferir` | Transferir |
| GET | `/api/v1/contas/{numero}/extrato` | Extrato |
