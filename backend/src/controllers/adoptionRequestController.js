import { AppDataSource } from "../config/database.js";
import { AdoptionRequest } from "../entities/AdoptionRequest.js";
import { User } from "../entities/User.js";
import { Pet } from "../entities/Pet.js";
import { publishEvent } from "../messaging/eventPublisher.js";

export async function getRequests(req, res) {
  try {
    const repository = AppDataSource.getRepository(AdoptionRequest);

    const requests = await repository.find({
      relations: ["user", "pet"],
    });

    return res.status(200).json(requests);
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao listar solicitações.",
      error: error.message,
    });
  }
}

export async function getRequestById(req, res) {
  try {
    const repository = AppDataSource.getRepository(AdoptionRequest);

    const request = await repository.findOne({
      where: { id: Number(req.params.id) },
      relations: ["user", "pet"],
    });

    if (!request) {
      return res.status(404).json({
        message: "Solicitação não encontrada.",
      });
    }

    return res.status(200).json(request);
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao buscar solicitação.",
      error: error.message,
    });
  }
}

export async function createRequest(req, res) {
  try {
    const { userId, petId, mensagem } = req.body;

    if (!userId || !petId) {
      return res.status(400).json({
        message: "userId e petId são obrigatórios.",
      });
    }

    const userRepository = AppDataSource.getRepository(User);
    const petRepository = AppDataSource.getRepository(Pet);
    const requestRepository = AppDataSource.getRepository(AdoptionRequest);

    const user = await userRepository.findOne({
      where: { id: Number(userId) },
    });

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado.",
      });
    }

    const pet = await petRepository.findOne({
      where: { id: Number(petId) },
    });

    if (!pet) {
      return res.status(404).json({
        message: "Pet não encontrado.",
      });
    }

    const request = requestRepository.create({
      mensagem,
      status: "Pendente",
      user,
      pet,
    });

    await requestRepository.save(request);

    const responseRequest = {
      id: request.id,
      status: request.status,
      mensagem: request.mensagem,
      criadoEm: request.criadoEm,
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
      },
      pet: {
        id: pet.id,
        nome: pet.nome,
        especie: pet.especie,
      },
    };

    await publishEvent("solicitacao.criada", {
      recurso: "solicitacao",
      recursoId: request.id,
      dados: responseRequest,
    });

    return res.status(201).json({
      message: "Solicitação criada com sucesso.",
      request: responseRequest,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao criar solicitação.",
      error: error.message,
    });
  }
}

export async function updateRequest(req, res) {
  try {
    const repository = AppDataSource.getRepository(AdoptionRequest);

    const request = await repository.findOne({
      where: { id: Number(req.params.id) },
      relations: ["user", "pet"],
    });

    if (!request) {
      return res.status(404).json({
        message: "Solicitação não encontrada.",
      });
    }

    const { status, mensagem } = req.body;

    request.status = status ?? request.status;
    request.mensagem = mensagem ?? request.mensagem;

    await repository.save(request);

    const responseRequest = {
      id: request.id,
      status: request.status,
      mensagem: request.mensagem,
      criadoEm: request.criadoEm,
      user: {
        id: request.user.id,
        nome: request.user.nome,
        email: request.user.email,
      },
      pet: {
        id: request.pet.id,
        nome: request.pet.nome,
        especie: request.pet.especie,
      },
    };

    await publishEvent("solicitacao.atualizada", {
      recurso: "solicitacao",
      recursoId: request.id,
      dados: responseRequest,
    });

    return res.status(200).json({
      message: "Solicitação atualizada com sucesso.",
      request: responseRequest,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao atualizar solicitação.",
      error: error.message,
    });
  }
}

export async function deleteRequest(req, res) {
  try {
    const repository = AppDataSource.getRepository(AdoptionRequest);

    const request = await repository.findOne({
      where: { id: Number(req.params.id) },
      relations: ["user", "pet"],
    });

    if (!request) {
      return res.status(404).json({
        message: "Solicitação não encontrada.",
      });
    }

    const requestRemovida = {
      id: request.id,
      status: request.status,
      mensagem: request.mensagem,
      userId: request.user?.id,
      petId: request.pet?.id,
    };

    await repository.remove(request);

    await publishEvent("solicitacao.excluida", {
      recurso: "solicitacao",
      recursoId: Number(req.params.id),
      dados: requestRemovida,
    });

    return res.status(200).json({
      message: "Solicitação removida com sucesso.",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao remover solicitação.",
      error: error.message,
    });
  }
}