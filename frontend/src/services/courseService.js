import { supabase } from "../supabaseClient";

/**
 * Consulta catalogo de cursos desde supabase
 * @returns {Promise<Array>} - Retorna cursos existentes
 */

export async function getCourses() {
  const { data, error } = await supabase
    .from("cursos")
    .select("id_curso,nombre")
    .order("nombre", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
