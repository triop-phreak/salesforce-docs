---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee426cd31023b0f151675508dc798c3a64e14a47e5869c7d6aed895fe45134cf
title: "Creators: preparar datos en Internet"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/creator_data_prep.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/creator_data_prep.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c9367083117eadc1aff0a723419c0976c5e827949344cee1d42d63fff2af14a
description: As a Creator, prepare data on the web using the Data Source page in Tableau Cloud or Server.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Preparar datos en Internet

Una vez que se haya conectado a datos en Tableau Cloud o Tableau Server, puede usar la página de fuente de datos para configurar su fuente de datos y preparar los datos para el análisis.Tener los datos en un formato que Tableau acepte resulta fundamental a la hora de visualizar o realizar análisis en Tableau, así como para comunicar la información adecuada a las personas idóneas.

En este artículo se describe cómo preparar sus datos en el navegador con Tableau Cloud o Tableau Server.Aunque Tableau admite gran parte de la misma funcionalidad a la hora de preparar los datos para el análisis en el navegador como Tableau Desktop, consulte [Comparación de funcionalidades de creación web y Tableau Desktop](https://help.tableau.com/current/pro/desktop/es-es/server_desktop_web_edit_differences.htm) si desea descubrir las diferencias específicas entre los dos.

**Nota sobre cómo mantener sus datos actualizados:** si se ha conectado a un **archivo plano** (de texto o Excel) publicado, esos datos no se actualizarán aunque se modifiquen.Si sus datos se encuentran en un **servidor local** y publicados en Internet mediante Tableau Desktop, se procesarán como una extracción y no se actualizarán.Si precisa que los datos publicados mediante Tableau Desktop se actualicen en Internet, puede usar Tableau Bridge.Para obtener más información sobre estos requisitos, consulte [Mantener los datos actualizados](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm) y [Usar Bridge para mantener los datos actualizados](https://help.tableau.com/current/pro/desktop/es-es/qs_refresh_local_data.htm).

## Recorrido por la página Fuente de datos

![El panel de fuente de datos en Tableau Cloud.](/tableau/current/es-es/pro/desktop/es-es/Img/online_datasource.png)

La página de fuente de datos presenta cuatro partes: 

### A: panel izquierdo

Muestra detalles sobre su conexión de datos.Por ejemplo, en el caso de datos basados en Excel, en el panel izquierdo se muestran el nombre del libro de trabajo de Excel y las hojas que este contiene.Si se trata de una base de datos, en el panel izquierdo se muestran el servidor, la base de datos o el esquema y las tablas de la base de datos.

### B: lienzo

Una vez conectado a la mayoría de los datos relacionales y basados en archivos, puede arrastrar una o más tablas a la zona del lienzo a fin de unirlas para el análisis.

En el lienzo, también puede unir tablas de la misma o varias fuentes de datos.

### C: cuadrícula de datos

Puede usar la cuadrícula de datos para revisar o cambiar el nombre de campos, crear cálculos, obtener una vista previa de los cambios y mucho más.

### D: cuadrícula de metadatos

Seleccione el botón de la cuadrícula de metadatos para ver los campos de su fuente de datos como filas.Esta vista resulta de utilidad para comprender la estructura de la fuente de datos.

## Configurar fuentes de datos

Después de conectarse a los datos, use la página Fuente de datos para configurar la fuente de datos y preparar los datos para el análisis.Se pueden crear muchas configuraciones opcionales antes de empezar el análisis.La configuración que se define en la página Fuente de datos crea la fuente de datos que Tableau usa para interpretar los datos e interactuar con ellos.

[Planificar la fuente de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_plan.htm)

[Relacione sus datos](https://help.tableau.com/current/pro/desktop/es-es/relate_tables.htm)

[Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm)

[Combinar datos](https://help.tableau.com/current/pro/desktop/es-es/joining_tables.htm)

[Unir los datos](https://help.tableau.com/current/pro/desktop/es-es/union.htm)

[Convertir un campo en un campo de fecha](https://help.tableau.com/current/pro/desktop/es-es/data_dateparse.htm)

[Pivotar datos de columnas a filas](https://help.tableau.com/current/pro/desktop/es-es/pivot.htm)

[Limpiar datos de Excel, CSV, PDF y Hojas de cálculo de Google con el intérprete de datos](https://help.tableau.com/current/pro/desktop/es-es/data_interpreter.htm)

### Editar y ordenar campos en la cuadrícula de datos

Puede efectuar cambios en sus campos en la cuadrícula de datos.Puede cambiar el nombre de los campos, agruparlos, crear alias, crear campos calculados, cambiar el tipo de datos y convertirlos en una medida.

[Información sobre la detección de tipos de campo y mejoras de nomenclatura](https://help.tableau.com/current/pro/desktop/es-es/data_clean_adm.htm)

[Comenzar a usar los cálculos en Tableau](https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_create.htm)

[Convertir un campo en un campo de fecha](https://help.tableau.com/current/pro/desktop/es-es/data_dateparse.htm)

[Tipos de datos](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles_datatypes.htm)

[Tipos de campos: dimensiones y medidas, azul y verde](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm)

## Administrar fuentes de datos

[Editar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/howto_connect.htm)

[Actualizar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/refreshing_data.htm)

[Reemplazar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_replace.htm)

[Cerrar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/close_connection.htm)

[Guardar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/export_connection.htm)

[Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm)