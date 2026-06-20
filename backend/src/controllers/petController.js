import { AppDataSource } from "../config/database.js";
import { Pet } from "../entities/Pet.js";
import { AdoptionRequest } from "../entities/AdoptionRequest.js";
import { publishEvent } from "../messaging/eventPublisher.js";

export async function getPets(req, res) {
  try {
    const petRepository = AppDataSource.getRepository(Pet);
    const pets = await petRepository.find();

    return res.status(200).json(pets);
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao listar pets.",
      error: error.message,
    });
  }
}

export async function getPetById(req, res) {
  try {
    const { id } = req.params;
    const petRepository = AppDataSource.getRepository(Pet);

    const pet = await petRepository.findOne({
      where: { id: Number(id) },
    });

    if (!pet) {
      return res.status(404).json({
        message: "Pet não encontrado.",
      });
    }

    return res.status(200).json(pet);
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao buscar pet.",
      error: error.message,
    });
  }
}

export async function createPet(req, res) {
  try {
    const { nome, especie, idade, porte, descricao, disponivel } = req.body;

    if (!nome || !especie || idade === undefined || !porte) {
      return res.status(400).json({
        message: "Nome, espécie, idade e porte são obrigatórios.",
      });
    }

    const petRepository = AppDataSource.getRepository(Pet);

    const novoPet = petRepository.create({
      nome,
      especie,
      idade,
      porte,
      descricao,
      disponivel,
    });

    await petRepository.save(novoPet);

    await publishEvent("pet.criado", {
      recurso: "pet",
      recursoId: novoPet.id,
      dados: novoPet,
    });

    return res.status(201).json({
      message: "Pet cadastrado com sucesso.",
      pet: novoPet,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao cadastrar pet.",
      error: error.message,
    });
  }
}

export async function updatePet(req, res) {
  try {
    const { id } = req.params;
    const { nome, especie, idade, porte, descricao, disponivel } = req.body;

    const petRepository = AppDataSource.getRepository(Pet);

    const pet = await petRepository.findOne({
      where: { id: Number(id) },
    });

    if (!pet) {
      return res.status(404).json({
        message: "Pet não encontrado.",
      });
    }

    pet.nome = nome ?? pet.nome;
    pet.especie = especie ?? pet.especie;
    pet.idade = idade ?? pet.idade;
    pet.porte = porte ?? pet.porte;
    pet.descricao = descricao ?? pet.descricao;
    pet.disponivel = disponivel ?? pet.disponivel;

    await petRepository.save(pet);

    await publishEvent("pet.atualizado", {
      recurso: "pet",
      recursoId: pet.id,
      dados: pet,
    });

    return res.status(200).json({
      message: "Pet atualizado com sucesso.",
      pet,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao atualizar pet.",
      error: error.message,
    });
  }
}

export async function deletePet(req, res) {
  try {
    const { id } = req.params;
    const petRepository = AppDataSource.getRepository(Pet);

    const pet = await petRepository.findOne({
      where: { id: Number(id) },
    });

    if (!pet) {
      return res.status(404).json({
        message: "Pet não encontrado.",
      });
    }

    const petRemovido = { ...pet };

    await petRepository.remove(pet);

    await publishEvent("pet.excluido", {
      recurso: "pet",
      recursoId: Number(id),
      dados: petRemovido,
    });

    return res.status(200).json({
      message: "Pet removido com sucesso.",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao remover pet.",
      error: error.message,
    });
  }
}

export async function getPetRequests(req, res) {
  try {
    const { id } = req.params;

    const petRepository = AppDataSource.getRepository(Pet);
    const requestRepository = AppDataSource.getRepository(AdoptionRequest);

    const pet = await petRepository.findOne({
      where: { id: Number(id) },
    });

    if (!pet) {
      return res.status(404).json({
        message: "Pet não encontrado.",
      });
    }

    const requests = await requestRepository.find({
      where: {
        pet: {
          id: Number(id),
        },
      },
      relations: ["user", "pet"],
    });

    return res.status(200).json({
      pet,
      solicitacoes: requests,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao listar solicitações do pet.",
      error: error.message,
    });
  }
}