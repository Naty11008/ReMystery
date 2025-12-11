Re:Mystery

📝 Descripción General

Re:Mystery es un minijuego interactivo ambientado en el universo de Re:Zero, donde el jugador debe descubrir quién es el asesino de Subaru 
usando consultas SQL para acceder a pistas dentro de una base de datos ficticia.

El jugador asume el rol de Subaru, quien debido a un hechizo de Echidna ha perdido parte de sus recuerdos. Para evitar morir nuevamente a manos de “esa persona”, 
debe investigar interrogando a personajes, lugares y eventos almacenados en la base de datos.

El reto combina:

Consulta de datos reales en SQLite

Pistas narrativas

Deducción lógica

Un sistema de intentos limitado para aumentar la tensión

📂 Objetivo del Juego

El objetivo es descubrir el nombre completo del asesino utilizando únicamente consultas SQL como:

SELECT * FROM characters;

SELECT * FROM dialogues WHERE character = 'Beatrice';

SELECT * FROM ...

Una vez el jugador cree saber la identidad del asesino, debe escribirla en el campo:

“El Asesino es:”

Si acierta, gana la partida. Si falla, pierde un intento (máximo 3 intentos).

🧩 Mecánicas Principales

🟦 1. Ejecución de Consultas SQL

El jugador escribe cualquier consulta SQL en un cuadro de texto:

Cuando presiona "Ejecutar SQL", el texto se envía al backend.

El servidor procesa:

Consultas tipo SELECT o PRAGMA → devuelve filas

Modificaciones (INSERT, UPDATE…) → también funcionan, pero el juego se basa en lectura

Los resultados se muestran en una tabla dentro de <pre id="output"></pre>.

🟥 2. Sistema de Investigación

Todo el lore, pistas, registros y conversaciones están dentro de tablas SQLite, como:

characters

dialogues

mapworld

torre_del_sabio_flugel

El jugador debe:

Descubrir el nombre de las tablas usando PRAGMA o SELECT

Revisar datos

Analizar diálogos, ubicaciones, objetos, etc.

Juntar pistas para determinar al culpable

🟧 3. Sistema de Intentos del Asesino

Manejado en app.js:

El nombre correcto del asesino es:

const KILLER_NAME = "Todd Fang";


El jugador tiene 3 intentos:

let attempts = 3;


Si acierta:

🎉 Correcto, Todd Fang era el asesino. ¡Felicidades!


Si falla:

❌ Incorrecto. Te quedan 2 intentos.


Si pierde todos:

💀 Fallaste. El asesino era Todd Fang.


Este sistema añade tensión narrativa y obliga al jugador a investigar antes de arriesgarse.

📖 Historia del Minijuego

Basada en la narrativa incluida en el index.html:

Subaru está viajando de regreso a la capital de Lugunica cuando muere nuevamente.
Echidna lo somete a una prueba y bloquea parte de sus recuerdos, advirtiéndole que aunque reviva, seguirá olvidando información clave.

Subaru sabe que:

El asesino está con él en el viaje o aparecerá pronto

Cada muerte lo regresará sin sus recuerdos investigados

Solo podrá deducir la verdad consultando datos previamente grabados

Por eso Subaru debe darse prisa en averiguar a su asesino antes de que sea tarde.

🧠 Cómo se Juega

Empiezas haciendo una consulta sugerida:

SELECT * FROM characters;


Buscas a Beatrice y luego consultas sus diálogos:

SELECT * FROM dialogues WHERE character = 'Beatrice';


Exploras otras tablas:

mapworld (locations)

torre_del_sabio_flugel

etc.

Juntas información sobre movimientos, sospechosos, interacciones y pistas.

Cuando creas conocer al culpable, lo escribes:

El asesino es: Todd Fang


Si aciertas, ganas. Si fallas 3 veces, pierdes.

🏅 Meta del Juego

El jugador aprende:

SQL básico–intermedio (SELECT, WHERE, LIKE, JOIN opcional)

A deducir pistas dentro de datos estructurados

A resolver un misterio narrativo dentro de una minijuego educativo

🛠 Tecnologías Utilizadas

HTML + CSS → Interfaz visual

JavaScript (app.js) → Lógica de consultas y asesino

Node.js + Express → Servidor API

SQLite → Base de datos del juego

fetch() → Comunicación cliente-servidor
