# Microserviço de Adoção de Pets

Projeto desenvolvido para a disciplina de **Desenvolvimento de APIs e Micro Serviços**.

O sistema consiste em uma API para gerenciamento de pets e solicitações de adoção, utilizando PostgreSQL, RabbitMQ, Docker e Swagger.

## Tecnologias utilizadas

* Node.js
* Express
* PostgreSQL
* TypeORM
* RabbitMQ
* Docker / Docker Compose
* Swagger/OpenAPI

## Funcionalidades

O projeto possui:

* CRUD completo de pets;
* CRUD completo de solicitações de adoção;
* cadastro simples de usuários;
* publicação de eventos no RabbitMQ;
* consumo de eventos e registro em auditoria;
* documentação Swagger em `/docs`.

## Mensageria

A API publica eventos ao criar, atualizar ou excluir pets e solicitações.

Eventos principais:

* `pet.criado`
* `pet.atualizado`
* `pet.excluido`
* `solicitacao.criada`
* `solicitacao.atualizada`
* `solicitacao.excluida`

O consumidor recebe esses eventos e salva os registros na tabela de auditorias.

## Como executar

Pré-requisito:

Ter o Docker Desktop instalado e em execução.

Na pasta raiz do projeto, onde está o arquivo docker-compose.yml, execute:

```bash
docker compose up -d
```

Esse comando sobe automaticamente:

* API;
* PostgreSQL;
* RabbitMQ.

## 
Não é necessário configurar manualmente o arquivo .env para execução via Docker Compose, pois as variáveis de ambiente já estão definidas no docker-compose.yml.

## Acessos

API:

```txt
http://localhost:3001
```

Swagger:

```txt
http://localhost:3001/docs
```

RabbitMQ Management:

```txt
http://localhost:15672
```

Login do RabbitMQ:

```txt
Usuário: guest
Senha: guest
```

## Principais rotas

### Pets

* `GET /pets`
* `GET /pets/{id}`
* `POST /pets`
* `PUT /pets/{id}`
* `DELETE /pets/{id}`

### Solicitações

* `GET /solicitacoes`
* `GET /solicitacoes/{id}`
* `POST /solicitacoes`
* `PUT /solicitacoes/{id}`
* `DELETE /solicitacoes/{id}`

### Usuários

* `GET /users`
* `GET /users/{id}`
* `POST /users`

### Auditorias

* `GET /auditorias`
* `GET /auditorias/{id}`

## Parar o ambiente

Para parar os containers, execute:

```bash
docker compose down
```

