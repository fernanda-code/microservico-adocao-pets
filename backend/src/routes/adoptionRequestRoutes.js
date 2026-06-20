import express from "express";
import {
  getRequests,
  getRequestById,
  createRequest,
  updateRequest,
  deleteRequest,
} from "../controllers/adoptionRequestController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Solicitações
 *   description: Gerenciamento das solicitações de adoção
 */

/**
 * @swagger
 * /solicitacoes:
 *   get:
 *     summary: Lista todas as solicitações de adoção
 *     tags: [Solicitações]
 *     responses:
 *       200:
 *         description: Lista de solicitações retornada com sucesso
 */
router.get("/", getRequests);

/**
 * @swagger
 * /solicitacoes/{id}:
 *   get:
 *     summary: Busca uma solicitação pelo ID
 *     tags: [Solicitações]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da solicitação
 *     responses:
 *       200:
 *         description: Solicitação encontrada com sucesso
 *       404:
 *         description: Solicitação não encontrada
 */
router.get("/:id", getRequestById);

/**
 * @swagger
 * /solicitacoes:
 *   post:
 *     summary: Cria uma nova solicitação de adoção
 *     tags: [Solicitações]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - petId
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 1
 *               petId:
 *                 type: integer
 *                 example: 1
 *               mensagem:
 *                 type: string
 *                 example: Tenho interesse em adotar este pet.
 *     responses:
 *       201:
 *         description: Solicitação criada com sucesso
 *       400:
 *         description: userId e petId são obrigatórios
 *       404:
 *         description: Usuário ou pet não encontrado
 */
router.post("/", createRequest);

/**
 * @swagger
 * /solicitacoes/{id}:
 *   put:
 *     summary: Atualiza uma solicitação de adoção
 *     tags: [Solicitações]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da solicitação
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: Aprovada
 *               mensagem:
 *                 type: string
 *                 example: Solicitação aprovada para adoção.
 *     responses:
 *       200:
 *         description: Solicitação atualizada com sucesso
 *       404:
 *         description: Solicitação não encontrada
 */
router.put("/:id", updateRequest);

/**
 * @swagger
 * /solicitacoes/{id}:
 *   delete:
 *     summary: Remove uma solicitação de adoção
 *     tags: [Solicitações]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da solicitação
 *     responses:
 *       200:
 *         description: Solicitação removida com sucesso
 *       404:
 *         description: Solicitação não encontrada
 */
router.delete("/:id", deleteRequest);

export default router;