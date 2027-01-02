---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83b05d21103ae5825c1e700d9e72fa71e78bd68818acdf8b21b31bae94748c93
title: Espacio en el disco del servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server/es-es/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b9af4f0770faf2adaef9d97db6278c8d4f2f9c221c3accb3552bafc0e51639b
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Saltar al contenido principal](#main-content)

# Espacio en el disco del servidor

**Nota:** esta vista solo está disponible para los administradores del servidor. Para obtener acceso a las vistas del servidor en implementaciones de varios sitios, haga clic en el menú Sitio y seleccione **Administrar todos los sitios**. Para obtener información sobre cómo acceder a las vistas administrativas, consulte [Vistas administrativas](https://help.tableau.com/current/server/es-es/adminview.htm) .

Use la vista Espacio en el disco del servidor para saber el espacio en disco que se está usando en el equipo o los equipos donde Tableau Server se ejecuta. El espacio en el disco hace referencia únicamente a la división en la que Tableau Server está instalado. Esta vista también puede servir para detectar cambios repentinos en el uso del espacio en disco.

Esta vista informa del uso del espacio en disco como un valor de GB decimal. Si el sistema operativo de los equipos de Tableau Server notifica el valor mediante GB binarios, las cantidades pueden diferir.

En una instalación distribuida, esta vista muestra información sobre cada equipo en el clúster.

![El gráfico de barras muestra el uso más reciente del espacio en disco, mientras que un gráfico de líneas muestra el uso del espacio libre en disco en gigabytes durante el último mes para cinco servidores distintos.](/tableau/current/es-es/server/es-es/Img/adminview_space_all_nodes.png)

La vista Espacio en el disco del servidor recoge dos gráficos:

- **¿Cuál es el uso de espacio en disco más reciente?**: este gráfico muestra el uso del espacio en disco durante los últimos 30 días tanto en gigabytes como a modo de porcentaje. Espacio en disco hace referencia únicamente a la división en la que Tableau Server está instalado.
- **¿Cuál ha sido la tendencia del espacio libre en disco en el último mes?**: este gráfico refleja los cambios producidos en el uso del espacio en disco durante el último mes. Coloque el puntero sobre una línea para ver la cantidad exacta de espacio libre en disco en ese justo momento.

Cuando queda poco espacio en disco en Tableau Server, puede eliminar archivos para liberar espacio.

Para obtener más información, consulte [Solucionar problemas con el uso del espacio en disco en los nodos de Tableau Server](https://help.tableau.com/current/server/es-es/trouble_disk_space.htm).

**Consejo:** puede hacer que Tableau Server le envíe una notificación cuando el espacio libre en disco esté por debajo del umbral que haya especificado. Para obtener más información, consulte [Configurar notificaciones de eventos del servidor](https://help.tableau.com/current/server/es-es/email.htm).