import { useEffect, useRef, useState } from 'react';
import Board from './Board';
import Header from './Header';
import Reset from './Reset';
import './App.css';

const jugadores = ['Player 1 - Xs', 'Player 2 - 0s'];
const vacio = () => Array.from({length: 3}, () => ['-', '-', '-']);
const inicial = () => ({values: vacio(), moves: 0, turn: jugadores[0]});
function ganador(tablero) {
  const lineas = [...tablero, ...[0, 1, 2].map(c => tablero.map(f => f[c])),
    tablero.map((fila, i) => fila[i]), tablero.map((fila, i) => fila[2-i])];
  return lineas.find(linea => linea[0] !== '-' && linea.every(v => v === linea[0]))?.[0];
}

export default function App() {
  const [partida, setPartida] = useState(inicial);
  const editada = useRef(false);
  const {values, moves, turn} = partida;
  const vencedor = ganador(values);
  const mensaje = vencedor ? 'Ha ganado ' + vencedor : moves === 9 ? 'Empate' : 'Turno de ' + turn;
  useEffect(() => { document.title = mensaje; }, [mensaje]);
  useEffect(() => {
    const controlador = new AbortController();
    async function cargar() {
      try {
        const r = await fetch('https://api.npoint.io/c734e05e43c5b87dd971', {signal: controlador.signal});
        if (!r.ok) return;
        const p = await r.json();
        if (Array.isArray(p.values) && p.values.length === 3 && p.values.every(f =>
          Array.isArray(f) && f.length === 3 && f.every(v => ['-', 'X', '0'].includes(v))) &&
          jugadores.includes(p.turn) && p.moves === p.values.flat().filter(v => v !== '-').length &&
          !controlador.signal.aborted && !editada.current) setPartida(p);
      } catch { /* Si el servicio falla, se puede jugar con el tablero local. */ }
    }
    cargar();
    return () => controlador.abort();
  }, []);
  function jugar(fila, columna) {
    editada.current = true;
    if (vencedor || values[fila][columna] !== '-') return;
    const signo = turn === jugadores[0] ? 'X' : '0';
    const tablero = values.map((f, i) => i === fila ? f.map((v, j) => j === columna ? signo : v) : f);
    setPartida({values: tablero, moves: moves + 1, turn: jugadores[signo === 'X' ? 1 : 0]});
  }
  function reiniciar() { editada.current = true; setPartida(inicial()); }
  return <main className="App"><h1>Tres en raya</h1><Header text={mensaje} />
    <Board values={values} appClick={jugar} /><p>Número de movimientos: {moves}</p>
    <Reset resetClick={reiniciar} /></main>;
}
