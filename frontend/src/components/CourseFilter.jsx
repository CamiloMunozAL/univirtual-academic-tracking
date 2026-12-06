/**
 * Permite filtrar las matrículas mediante el identificador del curso.
 *
 * @param {Object} props
 * @param {Array} props.courses - catalogo cursos complet
 * @param {string} props.selectedCourse - Identificador del curso seleccionado.
 * @param {Function} props.onCourseChange - Función para actualizar la selección.
 */

import { useRef } from "react";

function CourseFilter({ courses, selectedCourse, onCourseChange }) {
  const selectRef = useRef(null);

  function clearFilter() {
    onCourseChange("");
    // Devuelve el foco al selector cuando desaparece el botón.
    selectRef.current.focus();
  }

  return (
    <section className="panel course-filter" aria-label="Filtro de matrículas">
      <div className="course-field">
        <label htmlFor="course-filter">Filtrar por curso</label>
        <select
          ref={selectRef}
          id="course-filter"
          value={selectedCourse}
          onChange={(event) => onCourseChange(event.target.value)}
        >
          <option value="">Todos los cursos ({courses.length})</option>
          {courses.map((course) => (
            <option key={course.id_curso} value={course.id_curso}>
              {course.nombre}
            </option>
          ))}
        </select>
      </div>
      {selectedCourse && (
        <button className="button" type="button" onClick={clearFilter}>
          Limpiar filtro
        </button>
      )}
    </section>
  );
}

export default CourseFilter;
