
/*
Configuracion del cliente de supabase para la aplicacion
para consultar la base de datos de forma remota con su API REST
*/
import {createClient} from "@supabase/supabase-js";

// Parametros de conexion, se obtienen de las variables de entorno
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// creacion y exportacion del cliente
export const supabase = createClient(supabaseUrl, supabasePublishableKey);