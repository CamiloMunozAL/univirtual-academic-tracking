/*
pregunta b:
Por cada curso: número de matriculados, nota promedio y cuántos estudiantes no
tienen nota. Deben aparecer todos los cursos.
*/
select
	c.nombre as curso,
	count(m.id_matricula) as matriculados,
	avg(m.nota_actual) as nota_promedio,
  -- si restamos el total de matriculas - el total de matriculas con nota, nos da el total de matriculas sin nota
	count(m.id_matricula) - count(m.nota_actual) as estudiantes_sin_nota
from cursos c 
left join matriculas m on c.id_curso = m.id_curso
group by c.id_curso
order by c.id_curso;
