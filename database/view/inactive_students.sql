-- Vista de estudiantes inactivos por curso para la pagina web.
create or replace view public.estudiantes_inactivos as
select
    concat(e.nombres, ' ', e.apellidos) as nombre,
    e.correo,
    c.nombre as curso,
    m.ultimo_acceso,
    date '2026-11-15' - coalesce(
        m.ultimo_acceso, m.fecha_matricula
    ) as dias_sin_ingresar,
    m.id_matricula,
    m.id_curso
from matriculas m
inner join estudiantes e on m.id_estudiante = e.id_estudiante
inner join cursos c on m.id_curso = c.id_curso
where m.ultimo_acceso is null
      or date '2026-11-15' - m.ultimo_acceso > 14;