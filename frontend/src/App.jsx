import { useState, useEffect } from "react";
import { getInactiveStudents } from "./services/studentService";
import { getCourses } from "./services/courseService";
import "./App.css";
import StudentTable from "./components/StudentTable";
import CourseFilter from "./components/CourseFilter";

function App() {
  const [inactiveStudents, setInactiveStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");

  // Consulta estudiantes inactivos y cursos al cargar el componente
  useEffect(() => {
    async function fetchData() {
      try {
        const [studentsInactiveData, coursesData] = await Promise.all([
          getInactiveStudents(),
          getCourses(),
        ]);
        setInactiveStudents(studentsInactiveData);
        setCourses(coursesData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Filtra los estudiantes inactivos según el curso seleccionado
  const filteredStudents = selectedCourse
    ? inactiveStudents.filter(
        (student) => student.id_curso === Number(selectedCourse),
      )
    : inactiveStudents;

  return (
    <main>
      <h1>Seguimiento académico</h1>
      <h2>Estudiantes inactivos por curso</h2>
      <p>Fecha de corte: 15 de noviembre de 2026</p>
      {loading && <p>Cargando datos...</p>}
      {error && <p>Error al consultar los datos: {error}</p>}
      {!loading && !error && (
        <>
          {!selectedCourse ? (
            <p>Total de registros: {inactiveStudents.length}</p>
          ) : (
            <p>Total de registros filtrados: {filteredStudents.length}</p>
          )}
          <CourseFilter
            courses={courses}
            selectedCourse={selectedCourse}
            onCourseChange={setSelectedCourse}
          />
          {filteredStudents.length > 0 ? (
            <StudentTable students={filteredStudents} />
          ) : (
            <p>No hay estudiantes inactivos para el curso seleccionado.</p>
          )}
        </>
      )}
    </main>
  );
}

export default App;
