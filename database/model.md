
# Modelo relacional

La base de datos está compuesta por tres entidades:
estudiantes, cursos y matriculas.

La tabla matriculas resuelve la relación de muchos a muchos
entre estudiantes y cursos, almacenando adicionalmente la
fecha de matrícula, el último acceso y la nota actual.

## Diagrama entidad-relación

```mermaid
erDiagram
    ESTUDIANTES ||--o{ MATRICULAS : realiza
    CURSOS ||--o{ MATRICULAS : recibe

    ESTUDIANTES {
        INTEGER id_estudiante PK
        VARCHAR nombres
        VARCHAR apellidos
        VARCHAR correo
        VARCHAR ciudad
    }

    CURSOS {
        INTEGER id_curso PK
        VARCHAR codigo
        VARCHAR nombre
        VARCHAR programa
        VARCHAR docente
    }

    MATRICULAS {
        INTEGER id_matricula PK
        INTEGER id_estudiante FK
        INTEGER id_curso FK
        DATE fecha_matricula
        DATE ultimo_acceso
        NUMERIC nota_actual
    }
```

## Consideraciones

- Se conservan los nombres de los atributos originales.
- Una matrícula pertenece a un estudiante y a un curso.
- El último acceso y la nota actual pueden ser nulos.
- Un curso puede existir sin estudiantes matriculados.
