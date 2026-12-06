/**
 * Selector para filtrar regustros por curso
 * @param {Object} props
 * @param {Array<string>} props.courses - Cursos disponibles.
 * @param {string} props.selectedCourse - Curso seleccionado.
 * @param {Function} props.onCourseChange - Función para cambiar el curso.
 */

function CourseFilter({ courses, selectedCourse, onCourseChange }) {
  return (
    <div>
      <label htmlFor="course-filter">Filtrar por curso:</label>
      <select
        id="course-filter"
        value={selectedCourse}
        onChange={(e) => onCourseChange(e.target.value)}
      >
        <option value="">Todos</option>
        {courses.map((course) => (
          <option key={course.id_curso} value={course.id_curso}>
            {course.nombre}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CourseFilter;
