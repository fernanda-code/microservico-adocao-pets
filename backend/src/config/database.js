import "reflect-metadata";
import dotenv from "dotenv";
import { DataSource } from "typeorm";
import { User } from "../entities/User.js";
import { Pet } from "../entities/Pet.js";
import { AdoptionRequest } from "../entities/AdoptionRequest.js";
import { Auditoria } from "../entities/Auditoria.js";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: false,
  entities: [User, Pet, AdoptionRequest, Auditoria],
});

export async function connectDatabase() {
  try {
    await AppDataSource.initialize();
    console.log("Banco conectado com sucesso!");
  } catch (error) {
    console.error("Erro ao conectar no banco:");
    console.error(error);
  }
}