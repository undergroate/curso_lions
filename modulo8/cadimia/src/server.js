import 'dotenv/config';
import express from 'express';
import conectarBanco from './db.js';
import Matricula from './models/matricula.js';
import { calcularValoresMatricula } from './function.js';

const app = express();

app.use(express.json());
conectarBanco();

app.post('/matriculas', async (req, res) => {
  try {
    const { modalidade, plano, dataMatricula, ...outrosDados } = req.body;

  const resultado = calcularValoresMatricula(modalidade, plano);

    if (resultado.erro) {
      return res.status(400).json({ erro: resultado.erro });
    }

      const { valorMensal, valorTotal } = resultado;

    
    const novaMatricula = await Matricula.create({
      ...outrosDados,
      modalidade,
      plano,
      dataMatricula,
      valorMensal,
      valorTotal
    });

    return res.status(201).json(novaMatricula);

  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao criar matrícula', detalhes: error.message });
  }
});

// ==========================================
// 3.2 LISTAR TODOS OS PEDIDOS (READ)
// ==========================================

app.get('/matriculas', async (req, res) => {
  try {
    const matriculas = await Matricula.find();
    return res.status(200).json(matriculas);
  } catch (erro) {
    return res.status(500).json({ erro: 'Erro ao buscar matrículas' });
  }
});

// ==========================================
// 3.3 BUSCAR MATRICULAS POR CLIENTE (QUERY PARAMS)
// ==========================================

app.get('/matriculas/busca', async (req, res) => {
  try {
    const { cliente } = req.query;

    // Se o usuário não digitar nada na busca, traz todos
    if (!cliente) {
      const todos = await Matricula.find();
      return res.status(200).json(todos);
    }

    // Busca ignorando maiúsculas/minúsculas ('i') e partes do nome ($regex)
    const matriculasEncontradas = await Matricula.find({
      nomeCliente: { $regex: cliente, $options: 'i' }
    });

    return res.status(200).json(matriculasEncontradas);
  } catch (erro) {
    return res.status(500).json({ erro: 'Erro na busca por cliente' });
  }
});   


// ==========================================
// 3.4 ATUALIZAR STATUS DO PEDIDO (UPDATE)
// ==========================================

app.patch('/matriculas/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const matriculaAtualizada = await Matricula.findByIdAndUpdate(
      id,
      req.body,
      { returnDocument: 'after', runValidators: true }
    );

    if (!matriculaAtualizada) {
      return res.status(404).json({ mensagem: 'Matrícula não encontrada!' });
    }

    return res.status(200).json(matriculaAtualizada);
  } catch (erro) {
    return res.status(400).json({ erro: 'Erro ao atualizar matrícula', detalhes: erro.message });
  }
});
// ==========================================
// 3.5 REMOVER MATRICULA (DELETE)
// ==========================================
app.delete('/matriculas/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const matriculaRemovida = await Matricula.findByIdAndDelete(id);

    if (!matriculaRemovida) {
      return res.status(404).json({ mensagem: 'Matrícula não encontrada!' });
    }

    return res.status(200).json({ mensagem: 'Matrícula removida com sucesso!' });
  } catch (erro) {
    return res.status(400).json({ erro: 'Erro ao deletar matrícula' });
  }
});







  
  const PORTA = process.env.PORT || 3000;
  app.listen(PORTA, () => {
  console.log(`🚀 Servidor da Cantina rodando na porta ${PORTA}`);
})   