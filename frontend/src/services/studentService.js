import { supabase } from "./supabase";

/**
 * Consulta las matrículas inactivas desde la vista de Supabase,
 * ordenadas de mayor a menor cantidad de días sin ingresar.
 * @returns {Promise<Array>} Arreglo de estudiantes inactivos.
 * @throws {Error} Si ocurre un error al consultar los datos.
 */

async function getInactiveStudents() {
  const { data, error } = await supabase
    .from("estudiantes_inactivos")
    .select("*")
    .order("dias_sin_ingresar", { ascending: false });

  if (error) {
    throw new Error(
      `Error al obtener los estudiantes inactivos: ${error.message}`,
    );
  }
  return data;
}

export { getInactiveStudents };
