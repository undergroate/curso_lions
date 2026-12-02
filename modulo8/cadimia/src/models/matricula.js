import mongoose from 'mongoose';

const matriculaSchema = new mongoose.Schema({
  nomeCliente: {
    type: String,
    required: true,
    tolowercase: true
  },
  idade: {
    type: Number,
    required: true  
  },
  modalidade: {
    type: String,
    required: true,
    enum: ['Musculacao', 'Funcional', 'Dança'],
    tolowercase: true
  },
plano: {
    type: String,
    required: true,
    enum: ['Mensal', 'Trimestral', 'Semestral'],
    tolowercase: true
  },
dataMatricula: {
    type: String,
    required: true    
  },
  valorMensal: {
    type: Number,
    required: true
  },
  valorTotal: {
    type: Number
  },
  status: {
    type: String,
    default: 'Ativa',
    enum: ['Ativa', 'Cancelada', 'Pausada']
  }
});

const matricula = mongoose.model('matricula', matriculaSchema);

export default matricula;