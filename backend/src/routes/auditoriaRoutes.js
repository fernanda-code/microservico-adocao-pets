import express from "express";
import {
  getAuditorias,
  getAuditoriaById,
} from "../controllers/auditoriaController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Auditorias
 *   description: Consulta dos eventos consumidos e salvos pelo RabbitMQ
 */

/**
 * @swagger
 * /auditorias:
 *   get:
 *     summary: Lista todos os registros de auditoria
 *     tags: [Auditorias]
 *     responses:
 *       200:
 *         description: Lista de auditorias retornada com sucesso
 */
router.get("/", getAuditorias);

/**
 * @swagger
 * /auditorias/{id}:
 *   get:
 *     summary: Busca um registro de auditoria pelo ID
 *     tags: [Auditorias]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da auditoria
 *     responses:
 *       200:
 *         description: Auditoria encontrada com sucesso
 *       404:
 *         description: Auditoria não encontrada
 */
router.get("/:id", getAuditoriaById);

export default router;