-- Restringir el acceso directo a las tablas.
revoke all privileges
on public.estudiantes, public.cursos, public.matriculas
from public, anon, authenticated;

-- Permitir únicamente la lectura de la vista.
revoke all privileges
on public.estudiantes_inactivos
from public, anon, authenticated;

grant select
on public.estudiantes_inactivos
to anon;