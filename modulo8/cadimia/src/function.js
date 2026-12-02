export function calcularValoresMatricula(modalidade, plano) {
  const tabelaValores = {
    'Musculacao': 90,
    'Funcional': 120,
    'Dança': 100
  };

  const valorMensal = tabelaValores[modalidade];

  if (!valorMensal) {
    return { erro: 'Modalidade inválida.' };
  }

  let valorTotal = 0;

  if (plano === 'Mensal') {
    valorTotal = valorMensal * 1;
  } else if (plano === 'Trimestral') {
    valorTotal = (valorMensal * 3) * 0.90; // 10% de desconto
  } else if (plano === 'Semestral') {
    valorTotal = (valorMensal * 6) * 0.85; // 15% de desconto
  } else {
    return { erro: 'Plano inválido.' };
  }

  return { valorMensal, valorTotal };
}