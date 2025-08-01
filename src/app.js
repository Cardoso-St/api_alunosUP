import express from "express";
import cors from "cors";

import { conn } from "./sequelize.js";
import tabelaResponsavel from "./tabelas/tabelaResponsavel.js";
import tabelaAluno from "./tabelas/tabelaAluno.js";
import tabelaEnderecoResponsavel from "./tabelas/tabelaEnderecoResponsavel.js";

const PORT = 3334;

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

//conectar o banco e criar as tabelas
conn
  .sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor HTTP is running on PORT:${PORT}`);
    });
  })
  .catch((error) => console.log(error));

const logRoutes = (request, response, next) => {
  const { url, method } = request;
  const rota = `[${method.toUpperCase()}]- ${url}`;
  console.log(rota);
  next();
};

//MIDDLEWARE GLOBAL
app.use(logRoutes)

//listarTodos alunos
app.get("/alunos", logRoutes, async (request, response) => {
  try {
    const alunos = await tabelaAluno.findAll();
    response.status(200).json(alunos);
  } catch (error) {
    response.status(500).json({
      mensagem: "Erro interno do servidor ao listar Alunos",
    });
  }
});

// cadastrar aluno
app.post("/alunos", async (request, response) => {
  const { nome, email, responsavel_id } = request.body;

  if (!nome || nome.length < 2) {
    response.status(400).json({
      erro: "Erro no campo nome",
      mensagem: "O campo nome deve possuir 2 ou mais caracteres",
    });
    return;
  }
  if (!email) {
    response.status(400).json({
      erro: "Erro no campo email",
      mensagem: "O campo é um email, acrescente @",
    });
    return;
  }

  const novoAluno = {
    nome,
    email,
    responsavel_id
  };

  try {
    const AlunoCadastrado = await tabelaAluno.create(novoAluno);
    response.status(201).json(AlunoCadastrado);
  } catch (error) {
    console.log(error)
    response.status(500).json({
      mensagem: "Erro interno do servidor ao cadastrar aluno",
    });
  }
});

// Buscar aluno pelo iD
app.get("/alunos/:id", async (request, response) => {
  const { id } = request.params;

  if (!id) {
    response.status(400).json({ mensagem: "ID inválido" });
    return;
  }

  try {
    const alunoSelecionado = await tabelaAluno.findByPk(id);
    if (!alunoSelecionado) {
      response.status(404).json({
        erro: "Aluno não encontrado",
        mensagem: `ID ${id} não existe`,
      });
    }
    response.status(200).json(alunoSelecionado);
  } catch (error) {
    response.status(500).json({
      mensagem: "Erro interno do servidor ao cadastrar tarefa",
    });
  }
});

// Atualiza endereco
app.put("/alunos/:id", async (request, response) => {
  const { id } = request.params;
  const { nome, email } = request.body;

  if (!id) {
    response.status(400).json({ mensagem: "ID inválido" });
    return;
  }

  try {
    const alunoSelecionado = await tabelaAluno.findByPk(id);
    if (!alunoSelecionado) {
      response.status(404).json({
        erro: "Aluno não encontrada",
        mensagem: `ID ${id} não existe`,
      });
    }

    //Atualiza apenas os campos enviados
    console.log(alunoSelecionado);
    if (nome !== undefined) {
      alunoSelecionado.nome = nome;
    }
    if (email !== undefined) {
      alunoSelecionado.email = email;
    }
    await alunoSelecionado.save();
    response.status(200).json({
      mensagem: "aluno atualizado",
      aluno: alunoSelecionado,
    });
  } catch (error) {
    response.status(500).json({
      mensagem: "Erro interno do servidor ao cadastrar tarefa",
    });
  }
});

// deletar
app.delete("/alunos/:id", async (request, response) => {
  const { id } = request.params; 
  if (!id) {
    response.status(400).json({ mensagem: "Id inválido" });
    return;
  }

  try {
    const alunoSelecionado = await tabelaAluno.findByPk(id);
    if (!alunoSelecionado) {
      response.status(404).json({ mensagem: "tarefa não encontrada" });
      return;
    }
    await tabelaAluno.destroy({ where: { id } });
    response.status(204).send();
  } catch (error) {
    console.log("ERROR: ", error);
    response.status(500).json({
      mensagem: "Erro interno do servidor ao Excluir tarefa",
    });
  }
});


//Responsavell ----------------------------------------------------------

app.get("/responsavel", logRoutes, async (request, response) => {
  try {
    const responsaveis = await tabelaResponsavel.findAll();
    response.status(200).json(responsaveis);
  } catch (error) {
    response.status(500).json({
      mensagem: "Erro interno do servidor ao listar responsáveis",
    });
  }
});

app.post("/responsavel", async (request, response) => {
  const { nome, email, senha, idade, grauParentesco, dt_nascimento, telefone } = request.body;

  if (!nome || nome.length < 2) {
    response.status(400).json({
      erro: "Erro no campo nome",
      mensagem: "O campo nome deve possuir 2 ou mais caracteres",
    });
    return;
  }
  if (!email) {
    response.status(400).json({
      erro: "Erro no campo email",
      mensagem: "O campo é um email, acrescente @",
    });
    return;
  }
  if (!senha) {
    response.status(400).json({
      erro: "Erro no campo Senha",
      mensagem: "Adicione senha válida",
    });
    return;
  }
  if (!idade) {
    response.status(400).json({
      erro: "Erro no campo idade",
      mensagem: "Adicione idade válida",
    });
    return;
  }
  if (!grauParentesco) {
    response.status(400).json({
      erro: "Erro no campo Parentesco",
      mensagem: "Adicione parentesco válido",
    });
    return;
  }
  if (!dt_nascimento) {
    response.status(400).json({
      erro: "Erro no campo data de nascimento",
      mensagem: "Adicione data de nascimento válida",
    });
    return;
  }
  if (!telefone) {
    response.status(400).json({
      erro: "Erro no campo telefone",
      mensagem: "Adicione telefone válido com DD",
    });
    return;
  }

  const novoResponsavel = {
    nome,
    email,
    senha,
    idade,
    grauParentesco,
    dt_nascimento,
    telefone
  };

  try {
    const responsavelCadastrado = await tabelaResponsavel.create(novoResponsavel);
    response.status(201).json(responsavelCadastrado);
  } catch (error) {
    response.status(500).json({
      mensagem: "Erro interno do servidor ao cadastrar responsavel",
    });
  }
});

app.put("/responsavel/:id", async (request, response) => {
  const { id } = request.params;
  const { nome, email, senha, idade, grauParentesco, dt_nascimento, telefone } = request.body;

  if (!id) {
    response.status(400).json({ mensagem: "ID inválido" });
    return;
  }

  try {
    const responsavelSelecionado = await tabelaResponsavel.findByPk(id);
    if (!responsavelSelecionado) {
      response.status(404).json({
        erro: "responsavel não encontrado",
        mensagem: `ID ${id} não existe`,
      });
    }

    //Atualiza apenas os campos enviados
    console.log(responsavelSelecionado);
    if (nome !== undefined) {
      responsavelSelecionado.nome = nome;
    }
    if (email !== undefined) {
      responsavelSelecionado.email = email;
    }
    if (senha !== undefined) {
      responsavelSelecionado.senha = senha;
    }
    if (idade !== undefined) {
      responsavelSelecionado.idade = idade;
    }
    if (grauParentesco !== undefined) {
      responsavelSelecionado.grauParentesco = grauParentesco;
    }
    if (dt_nascimento !== undefined) {
      responsavelSelecionado.dt_nascimento = dt_nascimento;
    }
    if (telefone !== undefined) {
      responsavelSelecionado.telefone = telefone;
    }

    await responsavelSelecionado.save();
    response.status(200).json({
      mensagem: "responsavel atualizado",
      aluno: responsavelSelecionado,
    });
  } catch (error) {
    response.status(500).json({
      mensagem: "Erro interno do servidor ao atualizar responsavel",
    });
  }
});

//ENDERECOSSSSSSSSSSSSSSSSSSSS ----------------------------------------------------

//listarTodos alunos
app.get("/endereco", logRoutes, async (request, response) => {
  try {
    const enderecos = await tabelaEnderecoResponsavel.findAll();
    response.status(200).json(enderecos);
  } catch (error) {
    response.status(500).json({
      mensagem: "Erro interno do servidor ao listar Alunos",
    });
  }
});

app.post("/endereco", async (request, response) => {
  const { rua, n_casa, bairro, cidade, responsavel_id } = request.body;

  if (!rua || rua.length < 2) {
    response.status(400).json({
      erro: "Erro no campo rua",
      mensagem: "O campo rua deve possuir 2 ou mais caracteres",
    });
    return;
  }
  if (!n_casa) {
    response.status(400).json({
      erro: "Erro no campo numero da casa",
      mensagem: "O campo deve ser composto apenas por numeros inteiros",
    });
    return;
  }
  if (!bairro) {
    response.status(400).json({
      erro: "Erro no campo bairro",
      mensagem: "O campo deve ser preenchindo com o nome do seu bairro",
    });
    return;
  } if (!cidade) {
    response.status(400).json({
      erro: "Erro no campo cidade",
      mensagem: "O campo deve deve ser preenchindo com o nome da sua cidade",
    });
    return;
  } if (!responsavel_id) {
    response.status(400).json({
      erro: "Erro no campo responsavel_id",
      mensagem: "O campo deve ser ser preenchindo com o id do aluno que pertence ao endereço",
    });
    return;
  }

  const novoEndereco = {
    rua,
    n_casa,
    bairro,
    cidade,
    responsavel_id,
  };

  try {
    const enderecoCadastrado = await tabelaEnderecoResponsavel.create(novoEndereco);
    response.status(201).json(enderecoCadastrado);
  } catch (error) {
    response.status(500).json({
      mensagem: "Erro interno do servidor ao cadastrar endereco",
    });
  }
});


app.use((request, response) => {
  response.status(404).json({ mensagem: "Rota não encontrada" });
});
