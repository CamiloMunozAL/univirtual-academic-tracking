
\set ON_ERROR_STOP on

BEGIN;

\copy estudiantes (id_estudiante, nombres, apellidos, correo, ciudad) FROM 'data/estudiantes.csv' WITH (FORMAT CSV, HEADER TRUE, ENCODING 'UTF8');

\copy cursos (id_curso, codigo, nombre, programa, docente) FROM 'data/cursos.csv' WITH (FORMAT CSV, HEADER TRUE, ENCODING 'UTF8');

\copy matriculas (id_matricula, id_estudiante, id_curso, fecha_matricula, ultimo_acceso, nota_actual) FROM 'data/matriculas.csv' WITH (FORMAT CSV, HEADER TRUE, ENCODING 'UTF8');

COMMIT;
