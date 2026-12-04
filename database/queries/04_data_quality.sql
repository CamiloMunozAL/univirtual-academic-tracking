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