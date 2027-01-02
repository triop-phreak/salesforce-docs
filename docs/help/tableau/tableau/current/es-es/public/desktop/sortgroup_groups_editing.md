---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 791961dec4ea4967e6bbdf635433543ddb900d65cb64b1e0ff58eff5d39b3c70
title: Asignar color a una vista usando grupos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52ccf19effee65eeae2d259002013b2ac23e073104f8078c417f2fc3f2d6ffed
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Asignar color a una vista usando grupos

Además de corregir errores de datos y combinar dimensiones, puede identificar visualmente grupos o marcas relacionadas seleccionando las marcas directamente. Esta técnica es especialmente útil cuando trabaja con un diagrama de dispersión o con una vista que no tiene encabezados que pueda seleccionar para definir el grupo.

1. Mantenga pulsada la tecla CTRL o Mayús del teclado para seleccionar una o más marcas en la vista. En Mac, utilice la tecla Mayús.
2. Siga uno de estos procedimientos para crear un grupo:
    
    - En Tableau Desktop, haga clic en el botón Grupo ![Un icono de clip adjunto y un icono de menú contextual.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc1.png) en la barra de herramientas o haga clic con el botón derecho y seleccione Grupo.
    - En Tableau Server o Tableau Cloud, haga clic en el icono Grupo en la descripción emergente.
    
    ![Un diagrama de dispersión con dos grupos de puntos de datos, uno en la parte inferior izquierda y otro en la parte superior derecha, con un icono de archivo adjunto resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc14.png)

Las marcas seleccionadas se agrupan y todos los demás miembros se combinan en una categoría "Otro". El campo de grupo nuevo se agrega automáticamente a Color. Para obtener más información sobre la agrupación de campos usando Otros, consulte [Incluir otro grupo](https://help.tableau.com/current/public/desktop/es-es/sortgroup_groups_creating.htm#Include).

![Un diagrama de dispersión que muestra la relación entre las ganancias y las ventas, segmentada por subcategoría.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc15.png)

**Nota:** Si ya había campos en Color, estos se mueven a Detalle y son reemplazados por el campo de grupo.

Cuando crea grupos seleccionando marcas, es posible que las marcas representen a varias dimensiones. Por ejemplo, puede tener un diagrama de dispersión que muestra las ventas en comparación con las ganancias por Región y Subcategoría. En este caso, una selección de marcas representará a miembros de las dimensiones Región y Subcategoría. Cuando la selección representa varias dimensiones, el menú Grupo le permite elegir si desea agrupar en Todas las dimensiones o en una dimensión determinada.

![Un diagrama de dispersión con descripción emergente que muestra las opciones de archivos adjuntos.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc16.png)

En el ejemplo anterior, las 5 marcas seleccionadas representan una región y las siguientes combinaciones de subcategorías.

- Oeste, Fotocopiadoras
- Oeste, Encuadernadoras
- Oeste, Accesorios
- Este, Fotocopiadoras
- Central, Fotocopiadoras
- Sur, Arte
- Sur, Sobres
- Sur, Etiquetas
- Oeste, Sobres
- Oeste, Etiquetas

Las vistas siguientes muestran los resultados de agrupar estas medidas en Todas las dimensiones, Subcategoría y Región.

<table class="table--plain"><tbody><tr><th>Todas las dimensiones</th><th>Subcategoría</th><th>Región</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/ad-hoc17.png" alt="Un diagrama de dispersión que muestra la relación entre las ganancias y las ventas, segmentada por subcategoría."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/ad-hoc18.png" alt="Un diagrama de dispersión con dos grupos de puntos de datos."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/ad-hoc19.png" alt="Un diagrama de dispersión representa visualmente la correlación entre ganancias y ventas, con distinciones regionales codificadas por colores."></td></tr><tr><td style="vertical-align: top;">Las 5 marcas se combinan y el resto de las marcas se añade a la categoría "Otro".</td><td style="vertical-align: top;">Todas las marcas asociadas con cualquiera de las tres subcategorías se combinan y todo lo demás se agrega a una categoría "Otro".</td><td style="vertical-align: top;">Todas las marcas asociadas con las cuatro regiones se combinan y todo lo demás se agrega a una categoría "Otro".</td></tr></tbody></table>