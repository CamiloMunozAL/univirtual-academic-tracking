begin;

-- Restringir el acceso directo a las tablas.
revoke all privileges
on public.estudiantes, public.cursos, public.matriculas
from public, anon, authenticated;

-- Restringir privilegios sobre la vista
revoke all privileges
on public.estudiantes_inactivos
from public, anon, authenticated;

-- permitir lectura de los resultados de inactividad
grant select
on public.estudiantes_inactivos
to anon;


-- permitir consulta cursos
grant select
on public.cursos
to anon;

-- garantizar que seguridad RLS este habilitada
alter table public.cursos enable row level security;

-- recrear politica para ejecucion script denuevo
drop policy if exists anon_read_courses on public.cursos;

-- autorizar lectura cursos a rol anon
create policy anon_read_courses
on public.cursos
for select
to anon
using (true);

commit;