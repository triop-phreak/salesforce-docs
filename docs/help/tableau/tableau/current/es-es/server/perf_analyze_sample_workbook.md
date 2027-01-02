---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21e833e83b61085291c624c8a08bc001e47ea5c5fa3ec6fc49ee29a1ead74187
title: Analizar datos con el libro de trabajo de rendimiento de muestra
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/perf_analyze_sample_workbook.md
canonical_url: https://help.tableau.com/current/server/es-es/perf_analyze_sample_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2a00492a13c4802048907bc01be317e1a87801a5c73307d75543e5fb4db80f9
description: Analyze server data using the sample performance workbook for Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Analizar datos con el libro de trabajo de rendimiento de muestra

**Importante:** Antes de leer este tema, tiene que realizar los pasos de [Recopilar datos con el Monitor de rendimiento de Windows](https://help.tableau.com/current/server/es-es/perf_collect_perfmon.htm) y [Recopilar datos con el repositorio de Tableau Server](https://help.tableau.com/current/server/es-es/perf_collect_server_repo.htm).

Para empezar a analizar los datos que recopile con el Monitor de rendimiento de Windows (PerfMon) y con el repositorio de Tableau Server, descargue y use el libro de trabajo de rendimiento de ejemplo que proporciona Tableau. El libro de trabajo de muestra contiene hojas de trabajo para algunos de los indicadores de rendimiento más relevantes (por ejemplo, el uso de la CPU y de la memoria por proceso, actividad del disco, visualización de tiempos de carga, etc.). Después de descargar el libro de trabajo, úselo como un punto de inicio para la exploración de datos y amplíelo para adaptarlo a sus necesidades.

## Descargar el libro de trabajo de rendimiento de ejemplo

1. En el libro de trabajo que se ha incrustado a continuación, haga clic en el botón Descargar, en la esquina inferior derecha.
2. Abra el directorio donde descargó el libro de trabajo y haga doble clic en él para abrirlo en Tableau Desktop.

## Editar las conexiones con el repositorio de Tableau Server

Al abrir el libro de trabajo, debe editar las conexiones de datos para que apunten al repositorio de PostgreSQL para instalar Tableau Server.

En el libro de trabajo de ejemplo se incluyen las siguientes conexiones de fuentes de datos:

- **Tareas de fondo**: conexión con el repositorio de Tableau Server que combina la tabla `_background_tasks` con la tabla `_sites`.
- **Eventos históricos**: una conexión al repositorio de Tableau Server que combina las tablas `historical_events`, `hist_users` y `historical_event_types`.
- **Uso de recursos**: conexión con los datos recopilados con el Monitor de rendimiento.
- **Sesiones y tiempos de carga**: conexión con el repositorio de Tableau Server que combina las tablas `_users`, `_http_requests`, `_sessions` y `_sites`.

1. Desde cualquiera de las hojas del libro de trabajo, haga clic con el botón derecho en la fuente de datos **Tareas de fondo** en el panel **Datos**; a continuación, haga clic en **Editar fuente de datos**. (Tenga en cuenta que puede que tenga que hacer clic con el botón derecho en un dashboard y hacer clic en Mostrar todas las hojas.)
    
    ![El cuadro de diálogo Conexión de PostgreSQL muestra campos donde puede ingresar la dirección del servidor, el nombre de usuario y la contraseña.](/tableau/current/es-es/server/es-es/Img/perf_repo_connection_workbook.png)
2. Sustituya la dirección del servidor por el nombre de host o la dirección IP de su servidor.
3. Escriba la contraseña que ha establecido para el usuario `readonly`.
4. Haga clic en **Aceptar**.
5. Repita los pasos anteriores para la fuente de datos **Sesiones y tiempos de carga**.

## Editar la conexión con los datos del Monitor de rendimiento

1. Haga clic en la pestaña **Fuente de datos**.
2. En la lista de fuentes de datos, seleccione **Uso de recursos**.
    
    ![Seleccione Uso de recursos en el desplegable.](/tableau/current/es-es/server/es-es/Img/perf_ds_resource_usage.png)
3. En el menú, haga clic en **Datos** > **Uso de recursos** > **Editar conexión**.
4. Vaya al directorio en el que ha guardado los datos del Monitor de rendimiento.
5. Seleccione el archivo y haga clic en **Abrir**.

## Sustituir las referencias a los campos del Monitor de rendimiento

Como en los datos que recopile con PerfMon se incluyen referencias a nombres de host específicos, también debe sustituir las referencias en el libro de trabajo por nombres de campo específicos. Por ejemplo, al hacer clic en la hoja de trabajo **CPU**, puede observar que la mayoría de los campos tienen al lado un signo de exclamación de color rojo. Esto indica que falta el campo en la nueva fuente de datos.

![Las referencias de fuentes de datos rotas se muestran con un signo de exclamación rojo junto a ellas.](/tableau/current/es-es/server/es-es/Img/perf_broken_ds_reference.png)

Para asignar los campos de los datos a los campos del libro de trabajo, siga estos pasos:

1. Vaya a la hoja de trabajo **CPU** o a cualquiera de las hojas de trabajo que usen la fuente de datos Uso de recursos.
2. Haga clic con el botón derecho en un campo de la lista **Medidas** que contenga un signo de exclamación de color rojo.
3. Haga clic en **Reemplazar referencias**.
4. Seleccione el campo correspondiente en el cuadro de diálogo.
    
    Por ejemplo, puede sustituir las referencias a **\\\\SERVIDOR\\DiscoLógico(C:)\\Longitud de cola de disco actual**.

## Actualizar cálculos

En el libro de trabajo de ejemplo se incluyen cálculos que agregan el uso del procesador de varios procesos. Para ver datos de todos los procesos del servidor, debe editar los cálculos para incluir instancias adicionales de procesos del servidor.

Por ejemplo, en el cálculo % de CPU de VizQL Server se incluye una referencia a un proceso:

\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\]

Sin embargo, si en el servidor se ejecuta más de un proceso de VizQL Server, deberá agregar el proceso adicional en el cálculo. Por ejemplo, podría escribir lo siguiente:

_\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\] + \[\\\\YOUR-SERVER\\Process(vizqlserver#1)\\% Processor Time\]_

## Eliminar el filtro de fecha del extracto

Para limitar la cantidad de datos incluida en el libro de trabajo de rendimiento de ejemplo (y reducir el tamaño de la descarga), el libro de trabajo incluye un filtro de fecha en el extracto incluido. Las visualizaciones del libro de trabajo se mostrarán como espacios en blanco hasta que se elimine el filtro de fecha.

1. Haga clic en la pestaña Fuente de datos.
2. En la esquina superior derecha, haga clic en Editar.
    
    ![Haga clic en Editar junto a los botones de selección Conexión.](/tableau/current/es-es/server/es-es/Img/perf_edit_extract.png)
3. Seleccione el filtro de la fuente de datos.
4. Haga clic en Eliminar.
    
    ![Haga clic en el botón Eliminar.](/tableau/current/es-es/server/es-es/Img/perf_remove_date_filter.png)

## Publicar en Tableau Server

De manera opcional, cuando termine de actualizar el libro de trabajo de rendimiento, puede publicarlo en Tableau Server para que las vistas del libro de trabajo sean accesibles desde la interfaz de Tableau Server.