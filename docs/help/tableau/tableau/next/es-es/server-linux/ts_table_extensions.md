---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf28620de3767dd5f544e2b6c4d7ecbec6449695730ceff38a96b7f8f1ab6d3e
title: Extensiones de tabla
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb8ac8e7ed64133b2cca625e51b55518020d3fa05089e5341c50fde46b4dfcd2
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Extensiones de tabla

Las extensiones de tabla le permiten crear nuevas tablas de datos con un script de extensiones de análisis. Puede escribir un script TabPy o Rserve personalizado y, opcionalmente, agregar una o más tablas de entrada. Las extensiones de tabla son compatibles con Tableau Cloud, Tableau Server y Tableau Desktop. Este documento se centra en Tableau Server.

**Nota:** Los datos se actualizan cada vez que abre un libro de trabajo o actualiza una fuente de datos.

### Ventajas

Las extensiones de tabla tienen los siguientes beneficios tanto para usuarios nuevos como experimentados.

- Procesamiento de datos más rápido
- Editor de código bajo
- Se integra con [Pregunte a los datos](https://help.tableau.com/current/server/es-es/ask_data.htm) y [Explique los datos](https://help.tableau.com/current/server/es-es/explain_data_basics.htm)
- Se integra con TabPy y Rserve
- Los resultados se pueden utilizar para construir dashboards o visualizaciones.

## Requisitos previos

Antes de poder usar extensiones de tabla, debe completar la siguiente lista.

- Configurar una extensión de análisis
    - Para ver los pasos para configurar las conexiones de las extensiones de análisis, consulte [Configurar la conexión con las extensiones de análisis](https://help.tableau.com/current/server/es-es/config_r_tabpy.htm).
- Publicar su libro de trabajo.

## Crear una extensión de tablas

Para crear una nueva extensión de tabla, complete los pasos a continuación.

1. Abra un libro de trabajo publicado.

**Nota:** El libro de trabajo debe publicarse antes de que pueda agregar una extensión de tabla.

3. En **Hojas**, elija **Nueva extensión de tabla**.
    
    ![menú de conexiones](/tableau/next/es-es/server-linux/es-es/Img/new_table_extension.png)
4. (Opcional) Arrastre las hojas al panel de extensión de la tabla.
5. En **Elegir una conexión**, seleccione una extensión de análisis.
    
    ![menú desplegable de extensiones de análisis](/tableau/next/es-es/server-linux/es-es/Img/choose_analytics_extension.png)
6. En **Script**, escriba su script.
7. Seleccione **Aplicar** .
8. Elija **Actualizar ahora** y los resultados aparecerán en la pestaña **Tabla de salida**.
    
    ![tabla de resultados de salida](/tableau/next/es-es/server-linux/es-es/Img/table_extension_output_table.png)
9. En el campo **Nombre**, escriba un nombre único para la nueva extensión de tabla.
10. Vaya a la pestaña de la hoja y publique el libro de trabajo para guardarlo.

**Nota:** Si edita la tabla de entrada, debe presionar **Aplicar** nuevamente antes de poder ver o usar los datos actualizados de la tabla de salida.

> [!TIP]
> 
> Sugerencia para la **solución de problemas**: si la extensión de su tabla tiene un error, intente usar el botón circular **Actualizar** **fuente** **de datos**, ubicado junto al botón **Guardar**.

### **Extensiones de tabla frente a extensiones de análisis**

Tableau tiene algunas características diferentes con "extensión" en el nombre. Si bien algunos de estos productos no están relacionados, las extensiones de tabla y las extensiones de análisis sí lo están. La función de extensiones de tabla se basa en una conexión con extensiones de análisis para funcionar. Analicemos cada característica.

#### Extensiones de tabla

La función de extensiones de tabla le permite crear cálculos de libros de trabajo que envían datos y un script de procesamiento a su extensión de análisis. Los resultados devueltos se muestran como una tabla en la pestaña Fuente de datos y como medidas y dimensiones en el libro de trabajo.

#### Extensiones de análisis

La función de extensiones de análisis le permite ampliar los cálculos dinámicos de Tableau con lenguajes de programación como Python, herramientas externas y plataformas externas. Una vez que haya creado una conexión a una extensión de análisis, podrá comunicarse con su servidor externo a través de campos calculados. Para obtener más información, consulte [Configurar conexiones con extensiones de análisis](https://help.tableau.com/current/server/es-es/config_r_tabpy.htm).