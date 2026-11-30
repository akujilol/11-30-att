import React, { useState, useEffect } from 'react';

export function ListaTarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [novaTarefa, setNovaTarefa] = useState('');

  useEffect(() => {
    console.log('Lista de tarefas atualizada:', tarefas);
  }, [tarefas]);

  const adicionarTarefa = (e) => {
    e.preventDefault();
    if (novaTarefa.trim() === '') return;

    const item = {
      id: Date.now(),
      texto: novaTarefa,
    };

    setTarefas([...tarefas, item]);
    setNovaTarefa('');
  };

  const excluirTarefa = (idParaRemover) => {
    const listaAtualizada = tarefas.filter((tarefa) => tarefa.id !== idParaRemover);
    setTarefas(listaAtualizada);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>Lista de Tarefas</h2>

      <form onSubmit={adicionarTarefa} style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit">Adicionar</button>
      </form>

      <p>
        <strong>Total de tarefas:</strong> {tarefas.length}
      </p>

      <ul>
        {tarefas.map((tarefa) => (
          <li
            key={tarefa.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '8px',
            }}
          >
            <span>{tarefa.texto}</span>
            <button onClick={() => excluirTarefa(tarefa.id)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}