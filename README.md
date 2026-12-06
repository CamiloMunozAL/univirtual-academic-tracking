# Univirtual - Seguimiento académico

**Autor:** Camilo Eduardo Muñoz Albornoz

Prueba técnica para el proceso de selección de practicantes del Área de Sistemas de Univirtual, Universidad Tecnológica de Pereira.

**Aplicación publicada:** [Seguimiento académico](https://camilomunozal.github.io/univirtual-academic-tracking/)

**Consultas SQL:** [Ver consultas](database/queries/)

**Resultados:** [Ver resultados y análisis de calidad de datos](results/)

## Enfoque de trabajo

Antes de comenzar a programar, revisé los requisitos de la prueba y planteé una ruta de trabajo: modelado y carga de datos,
resolución de las consultas SQL, desarrollo de la interfaz web, despliegue y revisión final del funcionamiento.

Elegí PostgreSQL para trabajar con los datos relacionales y React con Vite por mi familiaridad con estas herramientas.
Para el despliegue decidí utilizar Supabase y GitHub Pages, evitando la necesidad de implementar y alojar un backend propio.

## Ejecución local

Con PostgreSQL instalado, ejecutar desde la raíz del repositorio:

```bash
createdb univirtual
psql -d univirtual -f database/schema.sql
psql -d univirtual -f database/load_data.sql
psql -d univirtual -f database/views/inactive_students.sql
```

El [modelo relacional](database/model.md), las [consultas SQL](database/queries/) y sus [resultados](results/) se encuentran en sus respectivas carpetas.

Para ejecutar el frontend se requiere Node.js 24 y npm:

```bash
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

El frontend consulta directamente la base de datos remota, por lo que no necesita PostgreSQL local para funcionar. En `.env.example` se incluyen la URL y la clave publishable de Supabase para facilitar la ejecución local. Estos valores son públicos por diseño y no se incluyen credenciales privadas ni administrativas.

## Decisiones técnicas

- Interpreté la referencia a la "pregunta 1" del enunciado como el literal a), ya que corresponde a la consulta de estudiantes inactivos y es coherente tanto con
  la definición de riesgo del literal c) como con la información solicitada para la página web.

- Para los estudiantes que nunca han ingresado al curso, decidí calcular los días sin ingresar desde la fecha de matrícula
  hasta la fecha de corte (15 de noviembre de 2026), dado que no existe un último acceso.

- En el cálculo del porcentaje de estudiantes en riesgo excluí los cursos sin matriculados, puesto que no es posible calcular un porcentaje sobre cero estudiantes.

- Inicialmente consideré obtener las opciones del filtro a partir de los resultados de la consulta de inactividad.
  Sin embargo, uno de los ocho cursos no aparecía en estos resultados porque no tenía matriculados. Decidí consultar el catálogo completo de cursos
  para que el usuario pueda seleccionar cualquiera de ellos y comprobar si tiene o no matrículas inactivas.

- Durante la exploración inicial de los datos en DBeaver observé coincidencias entre algunos nombres de estudiantes y diferencias en sus correos.
  A partir de esto desarrollé consultas para comprobar si existían registros duplicados y verificar sus matrículas asociadas.
  Opté por conservar los datos originales y documentar una posible corrección.

- Utilicé una vista SQL en Supabase para centralizar la lógica de inactividad y evitar duplicar esta consulta en el frontend.
  Desde React se consulta la vista `estudiantes_inactivos` y la tabla `cursos` mediante la API REST de Supabase.
  Para restringir el acceso a los datos, configuré permisos de solo lectura sobre estos dos recursos y una política RLS en la tabla `cursos`,
  sin permitir el acceso anónimo directo a las tablas `estudiantes` y `matriculas`.

## Despliegue

La base de datos PostgreSQL está alojada en Supabase y el frontend en GitHub Pages.

Configuré un workflow de GitHub Actions que instala las dependencias, analiza el código con ESLint, compila el frontend y lo publica automáticamente
al realizar un push a la rama `main`. Las variables públicas de Supabase se configuraron en GitHub Actions como variables del repositorio.

## Dificultades y mejoras

Considero que lo más retador fue tomar decisiones sobre aspectos que no estaban definidos explícitamente en el enunciado.
En varias ocasiones dediqué tiempo a evaluar distintas alternativas antes de decidir cuál era la más adecuada para el alcance del proyecto.

También aproveché para repasar un poco la sintaxis de SQL y aprender sobre RLS en Supabase y GitHub Actions.
Esta última herramienta me llamó la atención desde la entrevista, ya que no había tenido la oportunidad de utilizarla anteriormente.

Algunas mejoras quedaron fuera no tanto por falta de tiempo, sino porque busqué mantener una solución acorde al alcance de la prueba. Entre ellas, consideraría aplicar la corrección propuesta para los registros duplicados,
establecer restricciones para prevenirlos y agregar opciones de búsqueda y exportación en la aplicación web.
Si se trabajara con datos reales, también implementaría autenticación y autorización según los roles de los usuarios.

## Uso de inteligencia artificial y verificación

Durante el desarrollo utilicé las siguientes herramientas de apoyo:

- ChatGPT: apoyo en el planteamiento inicial de la solución, resolución de dudas, revisión de consultas SQL, evaluación de alternativas técnicas, aprendizaje de nuevos conceptos y mejora de la documentación en Markdown.
- GitHub Copilot: principalmente para el autocompletado de código en VS Code.
- Google Stitch: generación de una propuesta visual para la interfaz.
- Codex: adaptación de la propuesta visual al frontend existente y posterior revisión y simplificación de los estilos CSS.

Para verificar las propuestas de IA revisé el código, su lógica y los resultados obtenidos al ejecutarlo.

En la primera etapa trabajé con PostgreSQL local y DBeaver, comprobando la carga de los CSV, las relaciones entre las tablas y
los resultados de las cuatro preguntas SQL. Posteriormente trasladé la base de datos a Supabase y comprobé que la vista de inactividad devolviera
los mismos resultados que la consulta local.
También realicé peticiones HTTP para verificar los permisos de acceso a la API.

Para el frontend utilicé Chrome DevTools para revisar el diseño responsive y el funcionamiento de la interfaz. Realicé pruebas en computador, celular y tablet,
verificando los filtros, el contador y los resultados vacíos.

Finalmente ejecuté ESLint y la compilación del proyecto, y comprobé el funcionamiento del despliegue automático en dos ocasiones.

## Tiempo empleado

Estimo que gaste aproximadamente 5 horas de trabajo, distribuidas en varias sesiones. Parte de este tiempo también lo empleé explorando alternativas, consultando documentación y aprendiendo o recordando sobre herramientas que no había utilizado recientemente o nuevas para mi como github actions.
