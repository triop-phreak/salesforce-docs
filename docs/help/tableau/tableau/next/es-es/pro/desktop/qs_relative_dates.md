---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87bd55f39c915ee6a3542dab2d219e45be034e511d58e72cdb8d2452eefc040b
title: Crear filtros de fecha relativa
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caba0adad254e3ead4d16d3a86e389501fee645273f50ff45b709c7dbe82ba09
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Crear filtros de fecha relativa

Los filtros de fecha relativa se actualizan de forma dinámica para mostrar un período de tiempo relativo al abrir la vista, como la semana actual, el año hasta la fecha o los últimos 10 días. Los filtros de fecha relativa facilitan la creación de vistas que siempre muestran los datos más recientes.

### Paso 1: arrastrar un campo de fecha al estante Filtros

Arrastre un campo de fecha del panel Datos al estante Filtros. En el cuadro de diálogo Filtrar campo, seleccione Fecha relativa y haga clic en Siguiente.

![Cuadro de diálogo del campo de filtro con opciones para filtrar por fecha relativa o rango de fechas.](/tableau/next/es-es/pro/desktop/es-es/Img/qs_relative_dates1.png)

### Paso 2: seleccionar una unidad de tiempo

En el cuadro de diálogo Filtrar, haga clic en Fechas relativas y seleccione la unidad de tiempo del filtro. Por ejemplo, si quiere mostrar solo las últimas tres semanas, seleccione Semanas.

![Un cuadro de diálogo con opciones para filtrar fechas. Puede filtrar por fechas específicas o fechas relativas, como esta semana, la semana pasada o la próxima semana.](/tableau/next/es-es/pro/desktop/es-es/Img/qs_relative_dates2.png)

### Paso 3: definir el periodo de fecha

Use las opciones de la parte inferior del cuadro de diálogo Filtro para especificar qué periodo de fechas quiere incluir en la vista. Por ejemplo, para mostrar las tres últimas semanas, seleccione Última y luego seleccione el número 3.

![Un menú desplegable con opciones para filtrar por fechas relativas, incluidas las anteriores, las próximas o la semana actual.](/tableau/next/es-es/pro/desktop/es-es/Img/qs_relative_dates3.png)

El intervalo de tiempo específico seleccionado se muestra en la esquina superior derecha del cuadro de diálogo Filtrar.

![Una visualización filtrada por fechas relativas del 26 de abril de 2015 al 2 de mayo de 2015.](/tableau/next/es-es/pro/desktop/es-es/Img/qs_relative_dates4.png)

**Nota:** Los períodos de fecha "Última" incluyen la unidad de tiempo actual completa, incluso si algunas fechas aún no se han producido. Por ejemplo, si selecciona el último mes y la fecha actual es 7 de enero, Tableau mostrará las fechas del 1 de enero al 31 de enero.

### Paso 4: ver la actualización de vista

La vista ahora se actualizará para mostrar siempre el intervalo de fechas relativo que ha elegido.

![Un gráfico de líneas que muestra las tendencias de ganancias a lo largo de la fecha del pedido.](/tableau/next/es-es/pro/desktop/es-es/Img/qs_relative_dates5.png)

Después de haberlo crearlo, puede mostrar filtros de fechas relativas a modo de tarjetas. Consulte [Mostrar filtros interactivos en la vista](https://help.tableau.com/v0.0/pro/desktop/es-es/filtering.htm#ShowFilter). Para confirmar el intervalo de fechas específico, los usuarios pueden seleccionar el menú de la tarjeta de filtro:

![Una visualización filtrada por fechas relativas del 1 de enero de 2018 al 31 de diciembre de 2020.](/tableau/next/es-es/pro/desktop/es-es/Img/qs_relative_dates6.png)