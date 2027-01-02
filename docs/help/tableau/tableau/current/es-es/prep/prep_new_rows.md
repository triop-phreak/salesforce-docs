---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 979dc0e6655f4a702f89a5935dd7d60596ab30788626327467167214b291b179
title: Rellenar huecos en datos secuenciales
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_new_rows.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_new_rows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3021c6590cc25f1d0b2b648de0e7d9f81c0c95c23a2b459edd13c1a3b87456fb
description: Fill gaps in sequential data by generating new rows in Tableau Prep.
---
[Saltar al contenido principal](#main-content)

# Rellenar huecos en datos secuenciales

_Compatible con Tableau Prep Builder 2021.3.1 y posteriores y en la web en Tableau Server y Tableau Cloud versión 2021.3.0 y posteriores._

Cuando tenga lagunas en su conjunto de datos secuenciales, es posible que deba llenar esas lagunas con nuevas filas para analizar eficazmente sus datos o realizar análisis de tendencias. Puede utilizar el tipo de paso Nuevas filas para generar las filas que faltan y establecer opciones de configuración para obtener los resultados que necesita.

Se pueden generar nuevas filas para campos con valores numéricos (números enteros) o de fecha. Las opciones de configuración incluyen:

- Generar filas usando valores de un solo campo o dos campos
- Utilizar todos los datos del campo o seleccionar un rango de valores
- Crear un nuevo campo con los resultados o añadir las nuevas filas a sus campos existentes
- Establecer el incremento (hasta 10 000) que se utilizará al generar las nuevas filas
- Establecer los valores de las nuevas filas en cero, nulo o copiar el valor de la fila anterior.

**Ejemplos**

- **Ejemplo 1** : Tiene una tabla de datos de ventas, pero hay algunos días en los que no se registran ventas. Necesita una fila para todos los días, no solo los días en los que tuvo ventas. Con Nuevas filas puede generar filas para los días que faltan y agregarlas a su campo existente "Días de la semana". Dado que no se registran ventas para esos días, desea que el valor de la cantidad vendida sea cero.
    
    ![Una tabla etiquetada como tabla original junto a una tabla donde se agregaron filas faltantes mediante el paso de nuevas filas en Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_new_rows_example1.png)
- **Ejemplo 2** : Tiene una tabla de datos de ventas donde los pedidos completados se registran utilizando un rango de fechas. Necesitas una fila para cada día. Dado que no sabe cuántos pedidos se completaron cada día, desea que los valores de las nuevas filas sean nulos. Con Nuevas filas puede generar las filas que faltan entre las dos fechas y crear un nuevo campo llamado "Todos los días" para conservar sus datos originales.
    
    ![Una tabla etiquetada como tabla original junto a una tabla donde se agregaron filas faltantes mediante el paso de nuevas filas en Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_new_rows_example2.png)

## Generar nuevas filas

1. En el panel Flujo, haga clic en el icono del signo más ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) y seleccione Nuevas filas. Se muestra un paso de Nuevas filas en el panel Flujo.
    
    Complete los siguientes pasos para configurar sus opciones para generar las nuevas filas.
2. ¿Cómo desea añadir las nuevas filas? Utilice una de las siguientes opciones para seleccionar el campo o los campos en los que faltan filas.
    1. Valores de un campo : Genere filas faltantes a partir de valores en un solo campo. Utilice esta opción para los tipos de datos Número (entero) o Fecha.
        
        De forma predeterminada, utilice el valor mínimo y máximo para generar las filas que faltan. Esta opción utiliza todos los valores del campo. Si solo desea utilizar un rango de valores para generar las filas que faltan, establezca un valor de Inicio y un valor de Fin.
        
        **Nota**: Los campos Valor inicial y Valor final no se pueden usar para generar filas fuera de su conjunto de datos actual.
    2. Rangos de valores de dos campos : Genere nuevas filas utilizando un rango de valores entre dos campos de fecha. Esta opción solo está disponible para los tipos de datos Fecha; utiliza todos los valores del campo y requiere que ambos campos tengan el mismo tipo de datos.
3. ¿Dónde desea añadir las nuevas filas? Cuando usa un solo campo, puede agregar las nuevas filas a su campo existente o crear uno nuevo para preservar sus datos originales. Cuando utilice rangos de valores de dos campos, debe crear un nuevo campo.
    - Nombre del campo: Escriba un nombre para el nuevo campo.
        
        ![Cuadro de diálogo que pregunta dónde desea agregar nuevas filas, con la opción de crear nuevo campo seleccionada.](/tableau/current/es-es/prep/es-es/Img/prep_new_rows_new_field.png)
4. Especifique su valor de incremento : Insique un valor entre 1 y 10 000. Cada nueva fila se incrementa según el valor que seleccione. Si selecciona un valor que es mayor que el espacio entre los valores, no se generan nuevas filas.
    - **Campos numéricos**: Seleccione un valor numérico.
    - **Campos de fecha** : Seleccione un valor numérico y seleccione Día , Semana o Mes .
5. ¿Qué valores deberían tener sus nuevas filas? : Seleccione una opción para completar los otros valores de campo para las nuevas filas.
    
    - Valor nulo : Complete todos los valores de campo con valor nulo.
    - Valor nulo o cero : Complete todos los valores de texto con nulo y todos los valores numéricos con cero.
    - Copiar de la fila anterior : Complete todos los valores de campo con el valor de la fila anterior.
    
    ![Cuadro de diálogo que pregunta qué valores deben tener las nuevas filas, con la opción nula o cero seleccionada.](/tableau/current/es-es/prep/es-es/Img/prep_new_rows_values.png)

Las filas nuevas se muestran en el panel Filas generadas en **negrita** a medida que introduce sus ajustes de configuración. Los detalles de la fila se muestran en el panel Resultados de nuevas filas.

![Las nuevas filas en el panel Filas generadas se muestran en negrita en la configuración y los detalles de las filas se muestran en el panel Resultados de nuevas filas.](/tableau/current/es-es/prep/es-es/Img/prep_new_rows_results.png)