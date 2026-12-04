/* Pregunta
a. ¿Qué estudiantes llevan más de 14 días sin ingresar a alguno de sus cursos, o
nunca han ingresado? Muestra nombre, correo, curso, último acceso y días sin
ingresar.
Fecha de corte: 15 de noviembre de 2026. 2026-11-15
*/

select 
	concat(e.nombres,' ', e.apellidos ) as nombre,
	e.correo,
	c.nombre as curso,
	m.ultimo_acceso,
  -- si nunca se ha ingresado, se cuenta desde el dia de matricula, si ya se ha ingresado, se cuenta desde el ultimo acceso
	DATE '2026-11-15' - coalesce(m.ultimo_acceso , m. fecha_matricula ) as dias_sin_ingresar
from matriculas m
inner join estudiantes e on m.id_estudiante = e.id_estudiante
inner join cursos c	on m.id_curso = c.id_curso
where m.ultimo_acceso is null or DATE '2026-11-15' - m.ultimo_acceso > 14
order by dias_sin_ingresar desc;
