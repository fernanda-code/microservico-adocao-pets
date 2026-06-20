import amqp from "amqplib";
import dotenv from "dotenv";

dotenv.config();

const EXCHANGE_NAME = "pet_adocao_events";

export async function publishEvent(routingKey, payload) {
  try {
    const rabbitUrl = process.env.RABBITMQ_URL || "amqp://localhost:5672";

    const connection = await amqp.connect(rabbitUrl);
    const channel = await connection.createChannel();

    await channel.assertExchange(EXCHANGE_NAME, "topic", {
      durable: true,
    });

    const event = {
      event: routingKey,
      data: payload,
      createdAt: new Date().toISOString(),
    };

    channel.publish(
      EXCHANGE_NAME,
      routingKey,
      Buffer.from(JSON.stringify(event)),
      {
        persistent: true,
      }
    );

    console.log(`Evento publicado: ${routingKey}`);

    await channel.close();
    await connection.close();
  } catch (error) {
    console.error("Erro ao publicar evento:", error.message);
  }
}