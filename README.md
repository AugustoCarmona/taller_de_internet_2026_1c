# Taller de Internet I

Repositorio academico de la materia **Taller de Internet I**. Reune apuntes y ejemplos de clase sobre HTML, CSS y JavaScript vainilla.

La idea principal es que cada estudiante pueda encontrar rapido:

- El apunte teorico de cada tema.
- Ejemplos chicos y ejecutables.
- Practicas guiadas para resolver en clase o como tarea.

## Mapa Rapido

| Tema | Apunte | Ejemplos | Practicas |
| --- | --- | --- | --- |
| HTML | [HTML](apuntes/html.md) | [01-html/ejemplos](temas/01-html/ejemplos) | [Proyecto personal](temas/01-html/practicas/proyecto-personal) |
| CSS inicial | [CSS](apuntes/css.md) | [02-css/ejemplos](temas/02-css/ejemplos) | [Estilos iniciales](temas/02-css/practicas/estilos-iniciales) |
| CSS layout | [CSS layout](apuntes/css-layout.md) | [Flexbox y Grid](temas/02-css/ejemplos/02-flexbox-grid) | [Estilos iniciales](temas/02-css/practicas/estilos-iniciales) |
| JavaScript | [JavaScript](apuntes/javascript.md) | [03-javascript/ejemplos](temas/03-javascript/ejemplos) | En construccion |
| DOM y APIs | [JavaScript](apuntes/javascript.md) | [04-dom-apis/ejemplos](temas/04-dom-apis/ejemplos) | En construccion |

Tambien se puede abrir [index.html](index.html) en el navegador para usar el catalogo visual del repositorio.

## Estructura

```txt
.
├── apuntes/
│   ├── html.md
│   ├── css.md
│   ├── css-layout.md
│   └── javascript.md
├── temas/
│   ├── 01-html/
│   │   ├── README.md
│   │   ├── ejemplos/
│   │   └── practicas/
│   ├── 02-css/
│   │   ├── README.md
│   │   ├── ejemplos/
│   │   └── practicas/
│   ├── 03-javascript/
│   │   ├── README.md
│   │   └── ejemplos/
│   └── 04-dom-apis/
│       ├── README.md
│       └── ejemplos/
├── assets/
│   ├── data/
│   ├── img/
│   └── video/
├── css/
│   └── style.css
└── index.html
```

## Como Usar El Repo

1. Entrar al tema que se esta trabajando en clase.
2. Leer primero el `README.md` del tema.
3. Revisar el apunte vinculado.
4. Abrir los ejemplos en el navegador.
5. Resolver la practica correspondiente.

Los ejemplos estan pensados para ser simples y modificables. Si un ejemplo tiene `index.html`, se puede abrir directamente con doble click o desde la extension Live Server de VS Code.

## Convencion Para Agregar Contenido

Para mantener el repositorio facil de navegar, cada nuevo contenido deberia seguir esta forma:

```txt
temas/NN-nombre-del-tema/
├── README.md
├── ejemplos/
│   └── 01-nombre-del-ejemplo/
│       ├── index.html
│       ├── style.css
│       └── main.js
└── practicas/
    └── nombre-de-la-practica/
        ├── README.md
        └── index.html
```

No todos los ejemplos necesitan CSS o JS. La regla es incluir solo los archivos que aporten al tema trabajado.

## Informacion De La Materia

- **Carrera:** Licenciatura en Ciencia de Datos
- **Caracter:** Obligatoria
- **Dedicacion:** Cuatrimestral
- **Modalidad:** Presencial
- **Carga horaria:** 48 hs
- **Docentes:** Carmona, Augusto / Saucedo, Leonardo

## Unidades Tematicas

1. **Introduccion al desarrollo web y versionado de codigo con HTML**
   - Funcionamiento web basico.
   - Estructura de documentos HTML, etiquetas y semantica.
   - Introduccion a Git y GitHub.

2. **CSS y diseno web**
   - Selectores, modelo de caja, tipografia y colores.
   - Flexbox, Grid, media queries y diseno responsive.

3. **Fundamentos de programacion con JavaScript**
   - Tipos de datos, variables, operadores.
   - Condicionales, ciclos y funciones.

4. **DOM, APIs y datos**
   - Seleccion y modificacion de elementos del DOM.
   - Eventos e interactividad.
   - Solicitudes HTTP, JSON e integracion de datos externos.

5. **Proyecto integrador**
   - Desarrollo y despliegue de un portal web que consolide los contenidos de la materia.

## Cronograma Resumido

- **Semana 1 (09/03):** Recibimiento
- **Semana 2 (16/03):** Introduccion y HTML
- **Semana 3 (23/03):** Feriado
- **Semana 4 (30/03):** CSS inicial
- **Semana 5 (06/04):** CSS layout
- **Semana 6 (13/04):** JavaScript inicial
- **Semana 7 (20/04):** Control de flujo en JavaScript
- **Semana 8 (27/04):** JavaScript y DOM
- **Semana 9 (04/05):** JavaScript y APIs
- **Semana 10 (11/05):** Examen parcial + trabajo grupal
- **Semana 11 (18/05):** Trabajo grupal
- **Semana 12 (25/05):** Feriado
- **Semana 13 (01/06):** Trabajo grupal y defensa
- **Semana 14 (08/06):** Trabajo grupal y defensa
- **Semana 15 (15/06):** Feriado

## Bibliografia

- Duckett, J. (2011). *HTML & CSS: Design and Build Websites*. Wiley.
- Duckett, J. (2014). *JavaScript and jQuery: Interactive Front-End Web Development*. Wiley.
- Crockford, D. (2008). *JavaScript: The Good Parts*. O'Reilly.
- Mitchell, R. (2018). *Web Scraping with Python*. O'Reilly.
