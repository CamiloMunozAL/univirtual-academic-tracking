/*
Pregunta d:
d. Revisa la calidad de los datos. ¿Encuentras registros que deberían corregirse?
Explica qué encontraste y cómo lo detectaste.
*/

-- Inicialmente al revisar la tabla estudiantes se observaron posibles registros duplicados

-- Realizamos distintas consultas SQL para verificarlo.

-- Identificar correos con inconsistencias de formato.
select
    id_estudiante,
    nombres,
    apellidos,
    correo,
    lower(trim(correo)) as correo_normalizado
from estudiantes
where correo <> lower(trim(correo));


-- Identificar posibles estudiantes duplicados por correo normalizado.
select *
from estudiantes
where lower(trim(correo)) in (
    select lower(trim(correo))
    from estudiantes
    group by lower(trim(correo))
    having count(*) > 1
)
order by lower(trim(correo)), id_estudiante;


-- Observacion a partir de resultados: estudiantes con id_estudiante 5 y 18 tienen el mismo correo, y estudiantes con id_estudiante 59 y 60 también tienen el mismo correo.

-- Revisar las matriculas asociadas a los estudiantes duplicados.
select
    e.id_estudiante,
    concat(e.nombres, ' ', e.apellidos) as estudiante,
    c.nombre as curso,
    m.id_matricula,
    m.fecha_matricula,
    m.ultimo_acceso,
    m.nota_actual
from estudiantes e
left join matriculas m on e.id_estudiante = m.id_estudiante
left join cursos c on m.id_curso = c.id_curso
where e.id_estudiante in (5, 18, 59, 60)
order by e.id_estudiante, c.id_curso;


-- Verificar si una misma persona aparece matriculada varias veces en un curso, incluso con distintos id_estudiante
select
    lower(trim(e.correo)) as correo_normalizado,
    m.id_curso,
    count(*) as cantidad
from estudiantes e
inner join matriculas m on e.id_estudiante = m.id_estudiante
group by lower(trim(e.correo)), m.id_curso
having count(*) > 1;


-- Verificar si existen notas fuera del rango de 0 a 5.
select *
from matriculas
where nota_actual < 0
    or nota_actual > 5;


-- Verificar inconsistencias en las fechas.
select *
from matriculas
where ultimo_acceso < fecha_matricula
    or fecha_matricula > date '2026-11-15'
    or ultimo_acceso > date '2026-11-15';
