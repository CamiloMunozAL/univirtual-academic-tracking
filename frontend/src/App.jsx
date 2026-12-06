import { useState, useEffect } from "react";
import { getInactiveStudents } from "./services/studentService";
import { getCourses } from "./services/courseService";
import "./App.css";
import StudentTable from "./components/StudentTable";
import CourseFilter from "./components/CourseFilter";

function App() {
  const [inactiveStudents, setInactiveStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [requestAttempt, setRequestAttempt] = useState(0);

  useEffect(() => {
    // la variable permite ignorar los resultados de ejecuciones anteriores del efecto
    let isCurrent = true;

    // Consulta las matrículas y el catálogo completo en paralelo.
    async function fetchData() {
      try {
        const [studentData, courseData] = await Promise.all([
          getInactiveStudents(),
          getCourses(),
        ]);
        // Solo actualiza el estado si la ejecución del efecto es la más reciente.
        if (isCurrent) {
          setInactiveStudents(studentData);
          setCourses(courseData);
        }
      } catch (error) {
        if (isCurrent) {
          console.error(
            "Error al consultar los datos de la base de datos",
            error,
          );
          setHasError(true);
        }
      } finally {
        if (isCurrent) setLoading(false);
      }
    }

    fetchData();
    return () => {
      isCurrent = false;
    };
    // efecto se ejecuta nuevamente cuando cambia el valor de requestAttempt para reintentar la consulta en caso de error
  }, [requestAttempt]);

  // Restablecer los estados para reintentar la consulta de datos en caso de error
  function retryRequest() {
    setHasError(false);
    setLoading(true);
    setRequestAttempt((attempt) => attempt + 1);
  }

  // filtro de estudiantes inactivos según el curso seleccionado, si no hay curso seleccionado se muestran todos los estudiantes inactivos
  const filteredStudents = selectedCourse
    ? inactiveStudents.filter(
        (student) => student.id_curso === Number(selectedCourse),
      )
    : inactiveStudents;

  return (
    <>
      <header className="site-header">
        <div className="page-container header-content">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div>
              <div className="brand-heading">
                <span className="brand-title">Seguimiento académico</span>
                <span className="brand-label">Univirtual · Sistemas</span>
              </div>
              <p className="brand-description">
                Universidad Tecnológica de Pereira
              </p>
            </div>
          </div>
          <p className="cutoff-date">
            Fecha de corte{" "}
            <time dateTime="2026-11-15">15 de noviembre de 2026</time>
          </p>
        </div>
      </header>

      <main className="page-container dashboard">
        <div className="summary">
          <div className="panel introduction">
            <h1>Estudiantes inactivos por curso</h1>
            <p>
              Resultado de la consulta SQL del literal a) de la prueba técnica.
              Se muestran las matrículas que, al 15 de noviembre de 2026,
              acumulaban más de 14 días sin acceso al curso o nunca habían
              registrado un acceso.
            </p>
          </div>
          <div className="record-count" role="status" aria-atomic="true">
            <span className="record-count-label">Matrículas inactivas</span>
            <strong className="record-count-value">
              {loading
                ? "Consultando…"
                : hasError
                  ? "No disponible"
                  : filteredStudents.length}
            </strong>
          </div>
        </div>

        {loading && (
          <div className="panel state-panel loading-state">
            <span className="loading-indicator" aria-hidden="true" />
            <p>Consultando los registros y el catálogo de cursos…</p>
          </div>
        )}

        {hasError && (
          <div className="panel state-panel error-state">
            <div role="alert">
              <h2>No se pudieron cargar los datos</h2>
              <p>
                Ocurrió un error al consultar el servicio de la base de datos.
              </p>
            </div>
            <button
              className="button retry-button"
              type="button"
              onClick={retryRequest}
            >
              Reintentar consulta
            </button>
          </div>
        )}

        {!loading && !hasError && (
          <>
            <CourseFilter
              courses={courses}
              selectedCourse={selectedCourse}
              onCourseChange={setSelectedCourse}
            />
            {filteredStudents.length > 0 ? (
              <StudentTable students={filteredStudents} />
            ) : (
              <div className="panel state-panel empty-state">
                <h2>No se encontraron matrículas inactivas</h2>
                <p>
                  {selectedCourse
                    ? "No hay registros para el curso seleccionado a la fecha de corte."
                    : "No hay registros de inactividad en el catálogo a la fecha de corte."}
                </p>
              </div>
            )}
          </>
        )}

        <footer className="data-note">
          Para las matrículas sin accesos registrados, los días sin ingresar se
          calculan desde la fecha de matrícula hasta la fecha de corte.
        </footer>
      </main>
    </>
  );
}

export default App;
