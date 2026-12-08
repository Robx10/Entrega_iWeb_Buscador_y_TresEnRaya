# Dos ejemplos de React · guía de laboratorio

Descomprime el ZIP y abre una terminal en la carpeta del ejemplo que quieras ejecutar. Son proyectos independientes. Con Node 22.12 o posterior, ejecuta `npm install` y luego `npm run dev`. Abre la dirección que imprime Vite. El buscador usa la ruta `/buscador/`. Para comprobar la versión distribuible ejecuta `npm run build` y después `npm run preview`.

## Buscador de usuarios

**Objetivo.** Escribe un nombre y pulsa Buscar para consultar usuarios. «Ver todos» solicita la primera página del tamaño configurado, aunque quede texto en el campo. Cada resultado muestra nombre, apellido, correo e imagen. [Enunciado en vídeo](https://youtu.be/cg0cKumDRuA)

Los siguientes pasos son un recorrido por la implementación, acompañado de la secuencia de vídeos del curso.

1. **Arrancar y localizar el punto de entrada.** Abre `buscador/index.html`. El elemento `root` es el lugar donde React monta la aplicación. En `src/main.jsx`, `createRoot(...).render(<App />)` inicia el árbol de componentes. Cambia temporalmente el título del buscador en `src/App.jsx`, guarda y observa cómo se actualiza la página. [Vídeo 1](https://youtu.be/sUlOurcPlVs)
2. **Dividir la pantalla en componentes.** `App` coloca la cabecera, el formulario y los resultados. `Header.jsx` reúne el logo y el nombre; el nombre de esta copia procede de `user.json`. En el formulario, el botón de búsqueda envía el texto y «Ver todos» tiene `type="button"` para ejecutar una acción distinta. Comprueba que escribir y pulsar Intro equivale a pulsar Buscar. [Vídeo 2](https://youtu.be/VpyXMnw00Jc)
3. **Representar datos conocidos.** En `src/config/config.js`, cambia temporalmente `use_server` a `false`. Pulsa «Ver todos». La aplicación toma los datos de `src/constants/users.js` y pasa un array a `Resultados.jsx`. Su `map` transforma cada usuario en un elemento de lista; `key={item.id}` identifica al mismo usuario entre renderizados. Comprueba un nombre y un correo contra los del fichero. [Vídeo 3](https://youtu.be/0kDSE8uoI5A)
4. **Separar el texto escrito del resultado.** En `App.jsx`, `query` cambia con cada pulsación mediante `onChange`. `resultado` solo se reemplaza al consultar. Así puedes editar el siguiente nombre mientras sigues viendo la búsqueda anterior. En modo local, busca el apellido de alguien de la lista y luego una cadena inexistente: verás primero las coincidencias y después «Sin coincidencias». [Vídeo 4](https://youtu.be/YfmKjZBSibI)
5. **Conectar la API y verificar las dos rutas.** Restablece `use_server: true`. En la pestaña Red del navegador, pulsa «Ver todos» y busca `john`. La primera petición utiliza `/users?limit=30`; la segunda, `/users/search?q=john`. El programa espera el JSON, extrae `users` y muestra los resultados. El contador `ultimaPeticion` evita que una respuesta lenta sustituya a una búsqueda más reciente. Si desconectas la red, aparece un mensaje de error y puedes intentarlo otra vez. [Vídeo 5](https://youtu.be/krLaZR78ltg)

## Tres en raya

**Objetivo.** Dos jugadores comparten un tablero de nueve casillas. Cada pulsación válida coloca una marca, actualiza el turno y suma un movimiento. Esta implementación también reconoce victorias y empates.

1. **Definir una partida inicial.** En `tres-en-raya/src/App.jsx`, `inicial()` reúne un tablero vacío, cero movimientos y el turno de X. Cada fila es un array independiente. Pulsa Reset al empezar las pruebas para obtener siempre la misma posición, incluso si se ha recuperado una partida remota. [Vídeo 1](https://youtu.be/95IJqUTAGjA)
2. **Dibujar una cuadrícula.** Abre `Board.jsx`. El primer `map` recorre las filas y el segundo recorre sus columnas. Cada par de índices identifica una casilla: la esquina superior izquierda es (0,0) y el centro es (1,1). Comprueba que aparecen nueve botones. [Vídeo 2](https://youtu.be/uJEGprm6jac)
3. **Repartir responsabilidades.** `App` conserva la partida; `Header` muestra el turno; `Board` organiza la cuadrícula; `Square` pinta el valor recibido. Sigue el valor del centro desde `values[1][1]` hasta el texto del botón. Al compartir una única partida, cabecera y tablero siempre se renderizan a partir de los mismos datos. [Vídeo 3](https://youtu.be/mZBBqQDsF-c)
4. **Comunicar un clic hacia arriba.** En `Square.jsx`, `squareClick` comprueba si la casilla está vacía y pasa sus índices a `boardClick`. El tablero los reenvía a `jugar`, en `App.jsx`. Pulsa el centro dos veces: la segunda pulsación debe conservar la marca y el contador. [Vídeo 4](https://youtu.be/nOBw7re0skw)
5. **Actualizar el estado sin modificar la matriz anterior.** `jugar` crea una matriz con la nueva marca y llama a `setPartida` con el siguiente turno y `moves + 1`. Desde Reset, pulsa arriba a la izquierda y luego el centro. Debes ver X, 0 y dos movimientos. [Vídeo 5](https://youtu.be/10Y70hvFsAk)
6. **Reiniciar y comprobar el final.** `Reset.jsx` recibe una función; al pulsar el botón, `reiniciar` recupera los tres valores iniciales. Para probar una victoria, pulsa en orden (0,0), (1,0), (0,1), (1,1), (0,2). X completa la primera fila en cinco jugadas. Otra pulsación debe mantener el marcador. [Vídeo 6](https://youtu.be/o22a3I8GD40)
7. **Sincronizar con recursos externos.** El primer `useEffect` actualiza el título de la pestaña cuando cambia el mensaje de turno o final. El segundo intenta recuperar la posición inicial del servicio npoint utilizado por el ejemplo docente. Valida su estructura antes de aplicarla. Si el servicio tarda y ya has jugado o reiniciado, se conserva tu partida. Prueba también Reset con la red desconectada. [Vídeo 7](https://youtu.be/oTMXpVPILOM)

## Procedencia

Ejemplos adaptados de los repositorios públicos del grupo REACT-UPM: [buscador del MOOC, rama solucion](https://github.com/REACT-UPM/ejemplo_buscador_usuarios_MOOC/tree/solucion) y [tres en raya](https://github.com/REACT-UPM/ejemplo_tres_en_raya). Los enlaces numerados conservan el orden facilitado. Los apartados explican el código de este ZIP; la correspondencia exacta de cada apartado con la narración no se ha podido verificar. El buscador incluye los tests del ejemplo. El ZIP no contiene credenciales de entrega.
