---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 042d895bb988add0e77e1a5a2ee9ff2a9f682764c058478615b27617a1314065
title: Fechas personalizadas
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/dates_custom.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fdca68741e92045b6a1f77969adaaa2e136e733c93449b114ed44bf424336b9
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
    
    ![Interfaz para crear un filtro de fecha personalizado con opciones para detallar por trimestre.](/tableau/next/es-es/pro/desktop/es-es/Img/customdate1.png)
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

![Un gráfico de líneas de las tendencias de ventas desde el 4 de enero de 2011 hasta el 2 de febrero de 2011.](/tableau/next/es-es/pro/desktop/es-es/Img/month_day_year.png)