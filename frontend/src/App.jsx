import { useState, useEffect } from "react";
import { getInactiveStudents } from "./services/studentService";
import "./App.css";
import StudentTable from "./components/StudentTable";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Consulta estudiantes inactivos al cargar el componente
  useEffect(() => {
    async function fetchInactiveStudents() {
      try {
        const data = await getInactiveStudents();
        setStudents(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchInactiveStudents();
  }, []);

  return (
    <main>
      <h1>Seguimiento académico</h1>
      <h2>Estudiantes inactivos por curso</h2>
      <p>Fecha de corte: 15 de noviembre de 2026</p>
      {loading && <p>Cargando estudiantes...</p>}
      {error && <p>Error al consultar los datos: {error}</p>}
      {!loading && !error && (
        <>
          <p>Total de registros: {students.length}</p>
          <StudentTable students={students} />
        </>
      )}
    </main>
  );
}

export default App;
