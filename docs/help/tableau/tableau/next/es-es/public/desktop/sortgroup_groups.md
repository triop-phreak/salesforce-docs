---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 656f15391aacd02e7b379058be3f4b1ef2f7751ce5a5f3558e0c0404c7f72508
title: Corregir errores de datos o combinar miembros de dimensión mediante la agrupación de datos
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/es-es/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 462f20ecd87f87549f3064e5dfb4642e663a8620938dbeffe0910d679a1daa5c
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Corregir errores de datos o combinar miembros de dimensión mediante la agrupación de datos

Si usa grupos para corregir errores de datos (por ejemplo, para combinar "CA" y "California") o para combinar miembros de dimensión (por ejemplo, para combinar "East" y "West" regiones), la opción más fácil es seleccionar encabezados en la vista.

1. Mantenga pulsada la tecla CTRL o Mayús del teclado para seleccionar varios encabezados en la vista. En Mac, mantenga pulsada la tecla Comando.
2. Siga uno de estos procedimientos para crear un grupo:
    
    - En Tableau Desktop, haga clic en el botón Grupo ![Un icono de clip adjunto y un icono de menú contextual.](/tableau/next/es-es/public/desktop/es-es/Img/ad-hoc1.png) en la barra de herramientas, haga clic con el botón derecho y seleccione Grupo, o haga clic en el icono Grupo en la descripción emergente.
    - En Tableau Server o Tableau Cloud, haga clic en el icono Grupo en la descripción emergente.
    
    ![Un gráfico de barras con dos filas y tres columnas. La primera columna se denomina Subcategoría y contiene los valores Accesorios, Electrodomésticos, Arte, Carpetas,](/tableau/next/es-es/public/desktop/es-es/Img/ad-hoc2.png)

Los miembros seleccionados se combinarán en un solo miembro. En este ejemplo, la vista muestra ahora SUM(Ventas) en todas carpetas, los sobres y las cremalleras como marca única. Un nombre predeterminado se crea automáticamente utilizando los nombres de los miembros combinados. La dimensión del estante Filas o Columnas se reemplaza por el nuevo campo agrupado.

![Un gráfico de barras con dos columnas. La primera columna se denomina "Subcategoría" y contiene las subcategorías de productos. La segunda columna se denomina "Ventas" y contiene la suma de las ventas de cada subcategoría.](/tableau/next/es-es/public/desktop/es-es/Img/ad-hoc3.png)