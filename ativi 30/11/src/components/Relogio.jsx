import { useState, useEffect } from 'react';

export default function Relogio(){
    const [horaAtual, setHoraAtual] = useState(new Date())


useEffect(() =>{
    const intevalo = setInterval(() =>{
        setHoraAtual(new Date());
    }, 1000);
})
return (
    <div style={{ textAlign: 'center', fontFamily: 'monospace', padding: '20px' }}>
      <h2>Relógio Digital</h2>
      <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
        {horaAtual.toLocaleTimeString('pt-BR')}
      </p>
    </div>
  );
}