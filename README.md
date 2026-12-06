
# Univirtual - Seguimiento académico

**Autor:** Camilo Eduardo Muñoz Albornoz

Prueba técnica para el proceso de selección de practicantes del Área de Sistemas de Univirtual, Universidad Tecnológica de Pereira.

**Aplicación publicada:** <https://camilomunozal.github.io/univirtual-academic-tracking/>

**Modelo relacional:** [Ver modelo](database/model.md)

**Consultas SQL:** [Ver consultas](database/queries/)

**Resultados:** [Ver resultados y análisis de calidad de datos](results/)

## Enfoque de trabajo

Antes de programar, revisé los requisitos y planteé una ruta de trabajo: modelado y carga de datos, consultas SQL, desarrollo de la interfaz, despliegue y verificación.

Elegí PostgreSQL para trabajar con los datos relacionales y React con Vite por mi familiaridad con estas herramientas y la facilidad para organizar la interfaz mediante componentes y manejar estados, frente a JavaScript vanilla.

Utilicé JavaScript en lugar de TypeScript debido al alcance reducido de la aplicación y la estructura sencilla y conocida de los datos. Tampoco consideré necesario utilizar un framework como Next.js, pues no se requieren funcionalidades como el renderizado del lado del servidor.

Elegí Supabase y GitHub Pages porque la aplicación únicamente requiere dos tipos de consultas de lectura, por lo que la API REST de Supabase resulta suficiente sin necesidad de implementar un backend propio.

## Ejecución local

Con PostgreSQL instalado y los permisos necesarios, ejecutar desde la raíz del repositorio:

```bash
createdb univirtual
psql -d univirtual -f database/schema.sql
psql -d univirtual -f database/load_data.sql
psql -d univirtual -f database/views/inactive_students.sql
```

Para ejecutar el frontend se requiere Node.js 24 y npm:

```bash
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

El frontend consulta la base de datos remota mediante Supabase, por lo que no requiere PostgreSQL local para funcionar. El archivo `.env.example` incluye la configuración pública necesaria, sin credenciales privadas ni administrativas.

## Decisiones técnicas

- Interpreté la referencia a la "pregunta 1" como el literal a), por su relación con la definición de riesgo y la información solicitada para la página web.
- Para quienes nunca han ingresado, calculé los días de inactividad desde la fecha de matrícula hasta la fecha de corte (15 de noviembre de 2026).
- Excluí los cursos sin matriculados del cálculo del porcentaje de riesgo, ya que no es posible calcularlo sobre cero estudiantes.
- Decidí consultar el catálogo completo de cursos para que el filtro incluya los ocho cursos, incluso aquellos sin matrículas inactivas.
- Durante la exploración de los datos en DBeaver observé coincidencias entre nombres y diferencias en los correos. Comprobé los posibles duplicados mediante SQL, conservé los datos originales y documenté una propuesta de corrección.
- Utilicé una vista SQL para centralizar la lógica de inactividad. Configuré permisos de solo lectura sobre `estudiantes_inactivos` y `cursos`, una política RLS en esta última tabla y restringí el acceso anónimo directo a `estudiantes` y `matriculas`.
- Incorporé el ordenamiento por columnas como funcionalidad adicional, ya que es habitual en las tablas de datos y mejora su usabilidad sin ampliar considerablemente el alcance. Debido al reducido volumen de registros, implementé el filtrado y el ordenamiento en el frontend, sin dependencias ni peticiones adicionales. Conservé el orden inicial por días de inactividad y los registros sin acceso al final al ordenar por fecha.
- La paleta usa tonos aproximados de azul marino, azul y gris claro que observé al consultar el campus virtual de Univirtual.

## Despliegue

La base de datos está alojada en Supabase y el frontend en GitHub Pages. Configuré un workflow de GitHub Actions que instala las dependencias, ejecuta ESLint, compila y publica la aplicación automáticamente al realizar un push a `main`, utilizando las variables públicas de Supabase configuradas en el repositorio.

## Dificultades y mejoras

Lo más retador fue tomar decisiones sobre aspectos no definidos explícitamente en el enunciado y evaluar alternativas acordes al alcance del proyecto. También aproveché para repasar SQL y aprender sobre RLS en Supabase y GitHub Actions, herramienta que me llamó la atención desde la entrevista.

Busqué mantener una solución sencilla y acorde a los requisitos de la prueba. Como mejoras futuras, consideraría aplicar la corrección propuesta para los registros duplicados, establecer restricciones para prevenirlos y agregar opciones de búsqueda y exportación.

En un proyecto de mayor alcance y complejidad, consideraría utilizar TypeScript para mejorar la consistencia del tipado de los datos y facilitar el mantenimiento del código. Asimismo, si aumentara considerablemente el volumen de registros, evaluaría trasladar el filtrado y el ordenamiento a la base de datos e incorporar paginación del lado del servidor. Si se trabajara con datos reales, implementaría autenticación y autorización según los roles de los usuarios.

## Uso de inteligencia artificial y verificación

- **ChatGPT:** apoyo en el planteamiento inicial, resolución de dudas, revisión de consultas SQL, evaluación de alternativas, aprendizaje y documentación.
- **GitHub Copilot:** autocompletado de código en VS Code.
- **Google Stitch:** propuesta visual de la interfaz.
- **Codex:** adaptación de la propuesta visual, simplificación del CSS y ajustes visuales y de accesibilidad de los encabezados ordenables.

Verifiqué las propuestas revisando el código, su lógica y los resultados de su ejecución. Utilicé DBeaver para comprobar la carga de datos, las relaciones y las consultas SQL. Comparé los resultados locales con la vista desplegada en Supabase y realicé peticiones HTTP para verificar los permisos de la API.

Probé la interfaz mediante Chrome DevTools y en computador, celular y tablet. Implementé manualmente el ordenamiento con `useState` y `sort()`. Durante las pruebas detecté un correo que no se ordenaba correctamente debido a espacios adicionales, por lo que incorporé `trim()` durante la comparación, sin modificar los datos originales.

También ejecuté ESLint, la compilación y comprobé el despliegue automático.

## Tiempo empleado

Estimo que dediqué aproximadamente 5 horas de trabajo, distribuidas en varias sesiones, incluyendo la exploración de alternativas, consulta de documentación y aprendizaje de nuevas herramientas como GitHub Actions.
