import { AppDataSource } from "../config/database.js";
import { Auditoria } from "../entities/Auditoria.js";

export async function getAuditorias(req, res) {
  try {
    const repository = AppDataSource.getRepository(Auditoria);

    const auditorias = await repository.find({
      order: {
        criadoEm: "DESC",
      },
    });

    return res.status(200).json(auditorias);
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao listar auditorias.",
      error: error.message,
    });
  }
}

export async function getAuditoriaById(req, res) {
  try {
    const repository = AppDataSource.getRepository(Auditoria);

    const auditoria = await repository.findOne({
      where: { id: Number(req.params.id) },
    });

    if (!auditoria) {
      return res.status(404).json({
        message: "Auditoria não encontrada.",
      });
    }

    return res.status(200).json(auditoria);
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao buscar auditoria.",
      error: error.message,
    });
  }
}