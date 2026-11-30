import React, { useState, useEffect } from 'react';

const DADOS_JOGOS = [
  { id: 1, nome: 'Final Fantasy', categoria: 'RPG' },
  { id: 2, nome: 'Mario Kart', categoria: 'Corrida' },
  { id: 3, nome: 'Resident Evil', categoria: 'Terror' },
  { id: 4, nome: 'Counter Strike', categoria: 'FPS' },
];

export function CatalogoJogos() {
  const [jogos, setJogos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setJogos(DADOS_JOGOS);
      setCarregando(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);
  const jogosFiltrados = jogos.filter((jogo) =>
    jogo.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Catálogo de Jogos</h2>

      <input
        type="text"
        placeholder="Pesquisar jogo pelo nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '15px' }}
      />

      {carregando ? (
        <p>Carregando jogos...</p>
      ) : jogosFiltrados.length === 0 ? (
        <p>Nenhum jogo encontrado.</p>
      ) : (
        <ul>
          {jogosFiltrados.map((jogo) => (
            <li key={jogo.id} style={{ marginBottom: '8px' }}>
              <strong>{jogo.nome}</strong> — <em>{jogo.categoria}</em>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}