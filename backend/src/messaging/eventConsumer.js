import amqp from "amqplib";
import dotenv from "dotenv";
import { AppDataSource } from "../config/database.js";
import { Auditoria } from "../entities/Auditoria.js";

dotenv.config();

const EXCHANGE_NAME = "pet_adocao_events";
const QUEUE_NAME = "pet_adocao_auditoria_queue";

export async function startEventConsumer() {
  try {
    const rabbitUrl = process.env.RABBITMQ_URL || "amqp://localhost:5672";

    const connection = await amqp.connect(rabbitUrl);
    const channel = await connection.createChannel();

    await channel.assertExchange(EXCHANGE_NAME, "topic", {
      durable: true,
    });

    await channel.assertQueue(QUEUE_NAME, {
      durable: true,
    });

    await channel.bindQueue(QUEUE_NAME, EXCHANGE_NAME, "#");

    console.log("Consumidor de eventos iniciado.");

    channel.consume(QUEUE_NAME, async (message) => {
      if (message) {
        try {
          const content = JSON.parse(message.content.toString());

          const auditoriaRepository = AppDataSource.getRepository(Auditoria);

          const auditoria = auditoriaRepository.create({
            evento: content.event,
            recurso: content.data?.recurso || "desconhecido",
            recursoId: content.data?.recursoId || null,
            dados: content,
          });

          await auditoriaRepository.save(auditoria);

          console.log(`Evento consumido e salvo na auditoria: ${content.event}`);

          channel.ack(message);
        } catch (error) {
          console.error("Erro ao processar evento:", error.message);
          channel.nack(message, false, false);
        }
      }
    });
  } catch (error) {
    console.error("Erro ao iniciar consumidor de eventos:", error.message);
  }
}