// Formatea las fechas según la región colombiana
const accessDateFormat = new Intl.DateTimeFormat("es-CO", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * Componente que renderiza la tabla de matrículas inactivas.
 *
 * @param {Object} props
 * @param {Array} props.students - Registros de matrículas inactivas.
 */

function StudentTable({ students }) {
  return (
    <div
      className="panel table-scroll"
      role="region"
      aria-label="Matrículas inactivas por curso"
      tabIndex={0}
    >
      <table className="student-table">
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Correo electrónico</th>
            <th scope="col">Curso</th>
            <th scope="col">Último acceso</th>
            <th scope="col">Días sin ingresar</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id_matricula}>
              <th scope="row">{student.nombre}</th>
              <td className="student-email">{student.correo}</td>
              <td>{student.curso}</td>
              <td className="access-date">
                {student.ultimo_acceso === null ? (
                  <span className="no-access">Nunca ha ingresado</span>
                ) : (
                  <time dateTime={student.ultimo_acceso}>
                    {accessDateFormat.format(new Date(student.ultimo_acceso))}
                  </time>
                )}
              </td>
              <td>
                <span className="days-badge">
                  {student.dias_sin_ingresar}{" "}
                  {student.dias_sin_ingresar === 1 ? "día" : "días"}
                </span>
                {student.ultimo_acceso === null && (
                  <small className="inactivity-note">Desde su matrícula</small>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
