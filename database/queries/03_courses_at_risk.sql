/*
pregunta c:
¿Cuáles son los 3 cursos con mayor porcentaje de estudiantes en riesgo? Un
estudiante está en riesgo en un curso si su nota es menor a 3.0 o si cumple la
condición de la pregunta 1.
*/
-- uso de un cte para calcular el total de matriculados y el total de estudiantes en riesgo por curso
with riesgo_por_curso as(
	select
		c. nombre as curso,
		count(m.id_matricula) as matriculados,
    -- uso de un filtro para contar solo los estudiantes en riesgo de acuerdo a las condiciones
		count(*) filter(
			where
				m.nota_actual<3.0
				or m.ultimo_acceso is null
				or date '2026-11-15' - m.ultimo_acceso >14
			) as estudiantes_en_riesgo
	from cursos c
	inner join matriculas m on c.id_curso = m.id_curso
	group by c.id_curso
)
select
	curso,
	matriculados,
	estudiantes_en_riesgo,
	estudiantes_en_riesgo * 100.0/matriculados as porcentaje_riesgo
from riesgo_por_curso
order by porcentaje_riesgo desc
limit 3;