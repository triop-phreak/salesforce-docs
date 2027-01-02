---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff8ce737ddf1b4f5b636a3de21c1a23b224115ba7f2bcdb27af2092d92b93014
title: Fechas personalizadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 69b3b1871a743c3330479c99198978d1136cbe3215990c33e50ad2e92fe7e4c5
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Fechas personalizadas

Las fechas personalizadas son útiles si siempre utiliza una fecha en un nivel específico o si desea crear cálculos que dependen de una fecha agrupada o truncada.

Puede crear una fecha personalizada en el panel Datos o escribir un cálculo con las funciones `DATEPART` o `DATETRUNC`

1. Haga clic con el botón derecho (control + clic en un Mac) en un campo de fecha en el panel Datos y seleccione Crear > Crear fecha personalizada.
2. En la lista Detalle, seleccione el nivel que desea.
3. Especifique si desea que la fecha personalizada sea discreta (Fechas parciales) o continua (Valores de fecha).
    
    ![Interfaz para crear un filtro de fecha personalizado con opciones para detallar por trimestre.](/tableau/current/es-es/public/desktop/es-es/Img/customdate1.png)
4. Opcional: Escriba su propio nombre para el campo.
5. Cuando haya terminado, haga clic en Aceptar.

Las fechas personalizadas creadas de esta manera aparecen como campos nuevos en el panel Datos.

## Ejemplo: encabezados de columna con el formato mes, día y año

En este ejemplo se utiliza la fuente de datos "Muestra - Supertienda".

1. Arrastre \[Order Date\] a Columnas.
2. Arrastre Ventas a Filas.
3. Haga clic con el botón derecho en \[Fecha de pedido\], en el estante Columnas, y seleccione Más > Personalizado.
4. En el cuadro de diálogo Fecha personalizada, seleccione Mes/Día/Año en la lista desplegable Detalles.

Ahora, la vista tiene los encabezados de columna con el formato correcto:

![Un gráfico de líneas de las tendencias de ventas desde el 4 de enero de 2011 hasta el 2 de febrero de 2011.](/tableau/current/es-es/public/desktop/es-es/Img/month_day_year.png)