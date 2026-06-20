import express from "express";
import {
  getPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
  getPetRequests,
} from "../controllers/petController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Pets
 *   description: Gerenciamento de pets disponíveis para adoção
 */

/**
 * @swagger
 * /pets:
 *   get:
 *     summary: Lista todos os pets
 *     tags: [Pets]
 *     responses:
 *       200:
 *         description: Lista de pets retornada com sucesso
 */
router.get("/", getPets);

/**
 * @swagger
 * /pets/{id}/solicitacoes:
 *   get:
 *     summary: Lista as solicitações de adoção de um pet
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do pet
 *     responses:
 *       200:
 *         description: Solicitações do pet retornadas com sucesso
 *       404:
 *         description: Pet não encontrado
 */
router.get("/:id/solicitacoes", getPetRequests);

/**
 * @swagger
 * /pets/{id}:
 *   get:
 *     summary: Busca um pet pelo ID
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do pet
 *     responses:
 *       200:
 *         description: Pet encontrado com sucesso
 *       404:
 *         description: Pet não encontrado
 */
router.get("/:id", getPetById);

/**
 * @swagger
 * /pets:
 *   post:
 *     summary: Cadastra um novo pet
 *     tags: [Pets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - especie
 *               - idade
 *               - porte
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Mel
 *               especie:
 *                 type: string
 *                 example: Cachorro
 *               idade:
 *                 type: integer
 *                 example: 2
 *               porte:
 *                 type: string
 *                 example: Pequeno
 *               descricao:
 *                 type: string
 *                 example: Muito dócil e brincalhona.
 *               disponivel:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Pet cadastrado com sucesso
 *       400:
 *         description: Dados obrigatórios não informados
 */
router.post("/", createPet);

/**
 * @swagger
 * /pets/{id}:
 *   put:
 *     summary: Atualiza um pet existente
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do pet
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *                 example: Thor Atualizado
 *               especie:
 *                 type: string
 *                 example: Gato
 *               idade:
 *                 type: integer
 *                 example: 1
 *               porte:
 *                 type: string
 *                 example: Pequeno
 *               descricao:
 *                 type: string
 *                 example: Gato dócil, brincalhão e vacinado.
 *               disponivel:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Pet atualizado com sucesso
 *       404:
 *         description: Pet não encontrado
 */
router.put("/:id", updatePet);

/**
 * @swagger
 * /pets/{id}:
 *   delete:
 *     summary: Remove um pet pelo ID
 *     tags: [Pets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do pet
 *     responses:
 *       200:
 *         description: Pet removido com sucesso
 *       404:
 *         description: Pet não encontrado
 */
router.delete("/:id", deletePet);

export default router;