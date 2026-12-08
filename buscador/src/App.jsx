import { useRef, useState } from 'react';
import Header from './Header';
import Resultados from './Resultados';
import CONFIG from './config/config';
import { mock1 } from './constants/users';
import './App.css';

export default function App() {
  const [query, setQuery] = useState('');
  const [resultado, setResultado] = useState(null);
  const [estado, setEstado] = useState('');
  const ultimaPeticion = useRef(0);

  async function consultar(todos) {
    const id = ++ultimaPeticion.current;
    const texto = query.trim();
    setResultado(null);
    setEstado('Cargando…');
    try {
      let usuarios;
      if (CONFIG.use_server) {
        const ruta = todos ? '?limit=' + CONFIG.num_items : '/search?q=' + encodeURIComponent(texto);
        const respuesta = await fetch(CONFIG.server_url + ruta);
        if (respuesta.ok === false) throw new Error('HTTP ' + respuesta.status);
        usuarios = (await respuesta.json()).users;
      } else {
        usuarios = todos ? mock1.users.slice(0, CONFIG.num_items) : mock1.users.filter(
          u => (u.firstName + ' ' + u.lastName).toLowerCase().includes(texto.toLowerCase())
        );
      }
      if (!Array.isArray(usuarios)) throw new Error('Respuesta inesperada');
      if (id === ultimaPeticion.current) {
        setResultado(usuarios);
        setEstado(usuarios.length ? '' : 'Sin coincidencias');
      }
    } catch (error) {
      if (id === ultimaPeticion.current) setEstado('No se pudieron cargar los usuarios: ' + error.message);
    }
  }

  return <main id="main">
    <Header />
    <h2 id="buscador">Buscador de usuarios</h2>
    <form onSubmit={event => { event.preventDefault(); consultar(false); }}>
      <input id="query" aria-label="Texto a buscar" placeholder="Texto a buscar" value={query} onChange={event => setQuery(event.target.value)} />
      <button id="botonsearch" className="new">Buscar</button>
      <button id="botonall" className="new" type="button" onClick={() => consultar(true)}>Ver todos</button>
    </form>
    <p role="status">{estado}</p>
    {resultado && <Resultados resultado={resultado} />}
  </main>;
}
