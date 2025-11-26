# 🗂 API / Estructura de datos — Heroes VS Villanos

Este documento describe la estructura del **JSON mock** utilizado como fuente de datos en la aplicación, así como la lógica de filtrado, búsqueda y paginación implementada sobre él.

No existe un API real; sin embargo, se documenta como si fuera una API local para mantener buenas prácticas y claridad técnica.

---

# 1. JSON principal — `characters.json`

La aplicación carga los datos desde:


Cada personaje contiene la siguiente estructura:

```json
{
  "id": 1,
  "name": "Superman",
  "type": "hero",
  "universe": "DC",
  "description": "Último hijo de Krypton...",
  "image": "URL",
  "powers": ["Fuerza", "Vuelo", "Visión láser"],
  "alias": ["El Hombre de Acero"],
  "weaknesses": ["Kryptonita", "Magia"],
  "firstAppearance": "Action Comics #1 (1938)",
  "stats": {
    "strength": 100,
    "speed": 100,
    "intelligence": 85
  }
}

2. Campos principales

- id
Identificador único del personaje. Se usa para:

    favoritos
    búsqueda
    apertura de modal
    navegación interna

- name
Nombre principal del héroe o villano.

- type
Define si es:

    "hero"
    "villain"

- universe
Universo al que pertenece:

    Marvel
    DC

- description
Resumen general del personaje.

- image
Imagen mostrada en tarjetas y detalle.

- powers
Lista de habilidades en texto.

- alias
Nombres alternativos.

- weaknesses
Debilidades oficiales.

- firstAppearance
Primera aparición en cómics.

- stats
Metricas en rango 0–100:

    strength
    speed
    intelligence

3. Lógica de carga de datos
Los datos no provienen de un servidor; en cambio:

    CharactersService lee el JSON local usando HttpClient.
    Convierte la respuesta en un arreglo Character[].
    La UI consume estos datos mediante Observable.

4. Filtros disponibles (simulados como endpoints)
La aplicación implementa filtros que funcionan como si fueran endpoints reales:

4.1. Búsqueda global

Búsqueda en:

    nombre
    alias
    descripción

searchCharacters(query: string)

Ejemplo:
GET /characters?search=man

Resultados:

    Superman
    Batman
    Spider-Man

4.2. Filtrado por universo
character.universe === 'Marvel'
Equivalente a:

GET /characters?universe=Marvel

4.3. Filtrado por poder
character.powers.includes('Vuelo')
Simulado como:

GET /characters?power=Vuelo

4.4. 🔠 Ordenamiento
Tipos soportados:

    name-asc
    name-desc
    power-desc (por fuerza total)

Simulado como:

GET /characters?sort=A-Z
GET /characters?sort=Z-A
GET /characters?sort=power

5. Paginación (Simulada)
No existe desde backend real, así que se simula.

Método:

getHeroesPage()
getVillainsPage()

Funciona así:

    Cada página devuelve 6 elementos
    El servicio aumenta el índice interno
    Infinite scroll añade más resultados a la UI

Simula:

GET /heroes?page=2&pageSize=6

6. Endpoints simulados (formales)
- Listar todos los personajes  

    GET /characters

- Listar héroes

    GET /heroes

- Listar villanos

    GET /villains

- Buscar

    GET /characters?search=<query>

- Filtrar por universo

    GET /characters?universe=Marvel

- Filtrar por poder

    GET /characters?power=Vuelo

- Ordenar

    GET /characters?sort=name-asc
    GET /characters?sort=name-desc
    GET /characters?sort=power-desc

- Obtener por ID

    GET /characters/{id}

7. Respuestas de ejemplo
✔ Ejemplo de resultado múltiple:

    [
    {
        "id": 5,
        "name": "Thor",
        "type": "hero",
        "universe": "Marvel",
        "alias": ["Dios del Trueno"]
    },
    {
        "id": 6,
        "name": "Hulk",
        "type": "hero",
        "universe": "Marvel",
        "alias": ["Gigante Esmeralda"]
    }
    ]

8. Justificación técnica

    JSON permite carga rápida y sin servidor.
    Estructura simple facilita filtros eficientes.
    El uso de servicios Angular mantiene código limpio.

9. Conclusión
Aunque no existe una API real, la aplicación imita un backend mediante filtros, paginación y búsquedas locales, logrando una experiencia fluida y escalable.