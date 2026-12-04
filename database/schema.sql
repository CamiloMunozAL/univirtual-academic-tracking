
BEGIN;

CREATE TABLE estudiantes (
    id_estudiante INTEGER PRIMARY KEY,
    nombres TEXT NOT NULL,
    apellidos TEXT NOT NULL,
    correo TEXT NOT NULL,
    ciudad TEXT NOT NULL
);

CREATE TABLE cursos (
    id_curso INTEGER PRIMARY KEY,
    codigo TEXT NOT NULL UNIQUE,
    nombre TEXT NOT NULL,
    programa TEXT NOT NULL,
    docente TEXT NOT NULL
);

CREATE TABLE matriculas (
    id_matricula INTEGER PRIMARY KEY,
    id_estudiante INTEGER NOT NULL,
    id_curso INTEGER NOT NULL,
    fecha_matricula DATE NOT NULL,
    ultimo_acceso DATE,
    nota_actual NUMERIC,

    FOREIGN KEY (id_estudiante) REFERENCES estudiantes(id_estudiante),

    FOREIGN KEY (id_curso) REFERENCES cursos(id_curso)
);

COMMIT;
