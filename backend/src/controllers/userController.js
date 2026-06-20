import { AppDataSource } from "../config/database.js";
import { User } from "../entities/User.js";

export async function getUsers(req, res) {
  try {
    const repository = AppDataSource.getRepository(User);

    const users = await repository.find({
      select: {
        id: true,
        nome: true,
        email: true,
        criadoEm: true,
      },
    });

    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao listar usuários.",
      error: error.message,
    });
  }
}

export async function getUserById(req, res) {
  try {
    const repository = AppDataSource.getRepository(User);

    const user = await repository.findOne({
      where: { id: Number(req.params.id) },
      select: {
        id: true,
        nome: true,
        email: true,
        criadoEm: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "Usuário não encontrado.",
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao buscar usuário.",
      error: error.message,
    });
  }
}

export async function createUser(req, res) {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({
        message: "Nome, email e senha são obrigatórios.",
      });
    }

    const repository = AppDataSource.getRepository(User);

    const existingUser = await repository.findOne({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Já existe um usuário cadastrado com este email.",
      });
    }

    const user = repository.create({
      nome,
      email,
      senha,
    });

    await repository.save(user);

    return res.status(201).json({
      message: "Usuário cadastrado com sucesso.",
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email,
        criadoEm: user.criadoEm,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao cadastrar usuário.",
      error: error.message,
    });
  }
}