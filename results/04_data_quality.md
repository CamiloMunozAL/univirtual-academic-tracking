# Pregunta D - Calidad de los datos

## Hallazgos

Al revisar la tabla `estudiantes` en DBeaver, observe que algunos nombres y apellidos estaban repetidos. Para comprobar si se trataba de estudiantes duplicados, realicé consultas SQL utilizando `trim()` para eliminar los espacios exteriores de los correos y `lower()` para convertirlos a minúsculas.

Encontré los siguientes registros:

| Estudiante | IDs | Inconsistencia |
|---|---|---|
| Miguel Cardona | 5 y 59 | Correo con mayúsculas y espacios exteriores. |
| Daniela López | 18 y 60 | Correo con una mayúscula inicial. |

En ambos casos coinciden los nombres, apellidos, ciudades y correos normalizados, por lo que probablemente se trata de las mismas personas.

Posteriormente, revisé las matrículas asociadas a estos identificadores. Encontré que Miguel tiene cuatro matrículas y Daniela tiene dos, distribuidas entre sus respectivos registros. Ninguno presenta matrículas repetidas en un mismo curso.

## Otras validaciones

También realice consultas para comprobar si existían:

- Matrículas repetidas por correo normalizado y curso.
- Calificaciones fuera del rango de 0 a 5.
- Fechas de último acceso anteriores a la matrícula.
- Fechas posteriores a la fecha de corte (15/11/2026).

Ninguna de estas consultas devolvió registros.

## Propuesta de corrección

Primero se debe confirmar que los registros duplicados corresponden a las mismas personas. De ser así, considero que tocaria conservar los estudiantes con identificadores 5 y 18.

Antes de eliminar los registros 59 y 60, se deben trasladar sus matriculas a los identificadores que se van a conservar, para reunir toda la información académica de cada estudiante en un solo registro, sin perder sus calificaciones, fechas de matrícula ni últimos accesos.

Con esta corrección quedarían 58 estudiantes y se conservarían las 134 matrículas.

Para evitar que vuelva a ocurrir este problema, se podrían normalizar los correos antes de almacenarlos y establecer una restricción de unicidad sobre ellos, siempre que cada estudiante tenga un correo propio.

No realicé modificaciones sobre los datos originales.

## Evidencias

- [Consultas SQL](../database/queries/04_data_quality.sql)
- [Resultados obtenidos](04_data_quality.txt)