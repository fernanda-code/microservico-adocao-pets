import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Microserviço de Adoção de Pets",
      version: "1.0.0",
      description:
        "API para gerenciamento de pets, solicitações de adoção e auditoria de eventos com RabbitMQ.",
    },
    servers: [
      {
        url: "http://localhost:3001",
        description: "Servidor local",
      },
    ],
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerSpec = swaggerJsdoc(options);