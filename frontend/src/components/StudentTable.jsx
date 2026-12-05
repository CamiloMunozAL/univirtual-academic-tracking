/*
Tabla para mostrar estudiantes inactivos
*/

function StudentTable({ students }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Curso</th>
          <th>Último acceso</th>
          <th>Días sin ingresar</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id_matricula}>
            <td>{student.nombre}</td>
            <td>{student.correo}</td>
            <td>{student.curso}</td>
            <td>
              {student.ultimo_acceso
                ? student.ultimo_acceso
                : "No ha ingresado"}
            </td>
            <td>{student.dias_sin_ingresar}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentTable;
