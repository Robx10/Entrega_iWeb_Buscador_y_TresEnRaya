
export default function Resultados(props) {
	return (<div>
    <ul id="resultados">
      {props.resultado.map(item => (
        <li key={item.id}>          
          <p>Nombre: <b>{item.firstName}</b> {item.lastName}</p>
          <p>Email: {item.email}</p>
          <p><img src={item.image} alt={item.firstName + " " + item.lastName}/></p>
        </li>
      ))}
    </ul>

  </div>)
}