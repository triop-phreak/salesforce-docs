---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10763d6c029a23f2c37260452c34f0356371dd18c8b4d3eb32c15e45bcf664a0
title: Incrustar imágenes de vistas de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ccc3692181db1d9900ee8e561f8673f2c5082e435bba5c68944579c1dbacfa0
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Incrustar imágenes de vistas de Tableau Server

Además de incrustar una vista en una categoría `<script>` o `<iframe>` también puede incrustar la vista como imagen. Al incrustar una imagen, la vista no es interactiva, pero se actualiza cada vez que la página se recarga completamente y muestra los datos más recientes.

**Nota:** Este método solo funciona si los usuarios que acceden a la imagen incrustada tienen una sesión activa del navegador web con Tableau Server e inician sesión automáticamente con Active Directory.

1. Navegue a la página donde en la que desea incrustar la imagen.
2. Edite la página y añada una categoría `<img>` en la que el origen sea la URL que obtiene al hacer clic en Compartir en una vista y, a continuación, en Copiar enlace. Por ejemplo:
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">