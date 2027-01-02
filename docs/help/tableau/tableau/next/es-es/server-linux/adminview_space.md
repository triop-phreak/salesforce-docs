---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e5ceac359a2fd77b5db983f21d1f1634f5df0c95f212f239447b7ebda7af3f9
title: Estadísticas de uso del espacio
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01992a7def40a94409fb97cdfbebab5808b3eba23afffebc4a9ae4a1865d4bf4
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Saltar al contenido principal](#main-content)

# Estadísticas de uso del espacio

La vista Estadísticas de uso de espacio puede ayudarle a identificar el contenido de Tableau que consume la mayor cantidad de espacio en disco en el servidor. El uso del espacio en disco se muestra por usuario, por proyecto y por el tamaño del contenido de Tableau (libro de trabajo, fuente de datos, flujo de salida o conexión virtual), y se redondea al número más cercano.

Tenga en cuenta que las conexiones virtuales requieren Data Management. Consulte [Acerca de Data Management](https://help.tableau.com/v0.0/server-linux/es-es/dm_overview.htm) para obtener más detalles.

Para abrir esta vista, haga clic en Estado del sitio en el panel de navegación izquierdo y, luego, en Dashboard, haga clic en Estadísticas de uso de espacio .

![Un gráfico de barras en la vista de administración muestra la utilización del espacio en un sitio, categorizado por usuario, proyecto, libro de trabajo y fuente de datos.](/tableau/next/es-es/server-linux/es-es/Img/adminview_space.png)

Utilice el filtro Tamaño mín. para controlar qué contenido de Tableau se muestra, según la cantidad de espacio que consume.

En tres gráficos de barras se muestra información sobre el uso de espacio en Tableau Server:

- Usuarios que consumen la mayor cantidad de espacio: muestra los usuarios propietarios de fuentes de datos y libros de trabajo que usan la mayor cantidad de espacio. Haga clic en un nombre de usuario para filtrar por el usuario en los dos gráficos siguientes. Haga clic en la barra de la fuente de datos o en la barra del libro de trabajo de un usuario para filtrar los dos gráficos siguientes por el tipo de objeto del usuario. Haga clic en el usuario o barra seleccionados para anular la selección.
- Proyectos que consumen la mayor cantidad de espacio: muestra los proyectos con fuentes de datos y libros de trabajo que usan la mayor cantidad de espacio. Si se selecciona un usuario o tipo de objeto en el gráfico Usuarios que consumen la mayor cantidad de espacio, se mostrará información relacionada con la selección.
- Libros de trabajo, fuentes de datos, flujos y conexiones virtuales que consumen la mayor cantidad de espacio: muestra qué contenido de Tableau usa la mayor cantidad de espacio. Las barras están codificadas por colores, según la cantidad de tiempo transcurrido desde la última actualización.

Desplace el cursor sobre una barra para mostrar detalles de uso:

![Los usuarios están organizados por sitio, con su respectiva utilización del espacio representada en un gráfico de barras en la vista de administración.](/tableau/next/es-es/server-linux/es-es/Img/adminview_space_usage02.png)

Haga clic en una barra para seleccionarla y actualizar el resto de las áreas de la vista según la selección.