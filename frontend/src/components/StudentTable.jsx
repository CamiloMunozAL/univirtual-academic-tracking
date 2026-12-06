import { useState } from "react";

// Formatea las fechas según la región colombiana
const accessDateFormat = new Intl.DateTimeFormat("es-CO", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

// Define las columnas de la tabla y las propiedades por las que se pueden ordenar.
const columns = [
  { key: "nombre", label: "Nombre" },
  { key: "correo", label: "Correo electrónico" },
  { key: "curso", label: "Curso" },
  { key: "ultimo_acceso", label: "Último acceso" },
  { key: "dias_sin_ingresar", label: "Días sin ingresar" },
];

function sortStudents(students, { key, direction }) {
  // Ordena una copia para conservar intacto el arreglo recibido.
  return [...students].sort((firstStudent, secondStudent) => {
    const firstValue = firstStudent[key];
    const secondValue = secondStudent[key];

    // Deja las fechas nulas al final antes de aplicar la dirección del orden.
    if (firstValue === null && secondValue === null) return 0;
    if (firstValue === null) return 1;
    if (secondValue === null) return -1;

    // En formato YYYY-MM-DD, el orden de texto coincide con el de las fechas.
    const comparison =
      typeof firstValue === "number" && typeof secondValue === "number"
        ? firstValue - secondValue
        : firstValue.trim().localeCompare(secondValue.trim(), "es");

    return direction === "asc" ? comparison : -comparison;
  });
}

function StudentTable({ students }) {
  // Orden inicial: estudiantes con más días sin ingresar.
  const [sortConfig, setSortConfig] = useState({
    key: "dias_sin_ingresar",
    direction: "desc",
  });

  // Invierte la dirección si se selecciona la misma columna.
  function handleSort(key) {
    setSortConfig((prevConfig) => ({
      key,
      direction:
        prevConfig.key === key && prevConfig.direction === "asc"
          ? "desc"
          : "asc",
    }));
  }

  const sortedStudents = sortStudents(students, sortConfig);
  const isAscending = sortConfig.direction === "asc";
  const sortOrder = isAscending ? "ascending" : "descending";
  const sortArrow = isAscending ? "↑" : "↓";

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
            {columns.map((column) => {
              const isSorted = sortConfig.key === column.key;

              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={isSorted ? sortOrder : undefined}
                >
                  <button
                    className="sort-button"
                    type="button"
                    onClick={() => handleSort(column.key)}
                  >
                    {column.label}
                    <span className="sort-indicator" aria-hidden="true">
                      {isSorted ? sortArrow : "↕"}
                    </span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedStudents.map((student) => (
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
