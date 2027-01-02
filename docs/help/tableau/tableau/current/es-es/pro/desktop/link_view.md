---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aee2cea823db21d6fab4a947661ed295ba746f84a8147cf77451ae31d10a52f6
title: Enlace a un PNG, PDF o CSV de una vista
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1953f75c44828e6f80c6cb202b3059f9c92615fc097145ed989dcabdb1ee50e2
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Enlace a un PNG, PDF o CSV de una vista

**Nota:** Para descargar a estos formatos en lugar de vincularlos, consulte [Descargar vistas y libros de trabajo](https://help.tableau.com/current/pro/desktop/es-es/export.htm) o, si utiliza Tableau Desktop, consulte [Exportar vistas](https://help.tableau.com/current/pro/desktop/es-es/save_export_image.htm) y [Exportar datos](https://help.tableau.com/current/pro/desktop/es-es/save_export_data.htm).

Si trabaja con un sitio web o aplicación que no admita las [vistas de Tableau interactivas insertadas](https://help.tableau.com/current/pro/desktop/es-es/embed.htm), puede vincular con las versiones PNG o PDF de las mismas.

Si no está familiarizado con los scripts, también puede utilizar enlaces para convertir automáticamente vistas múltiples en archivos PNG, PDF o incluso CSV. Los archivos resultantes pueden compartirse con personas que no dispongan de cuentas de Tableau Cloud o Tableau Server, incorporados en presentaciones o archivados para su futura referencia.

Cuando enlaza cualquiera de estos formatos, siempre se cargan los datos más recientes disponibles en el servidor. Pero tenga en cuenta que los CSV de los libros de trabajo enlazan únicamente una hoja, la hoja cuyo título está en primer lugar en orden alfabético.

1. Con la ayuda de un propietario de contenido o administrador de sitio de Tableau, asegúrese de que su audiencia cuenta con los [permisos para acceder al contenido](https://help.tableau.com/current/online/es-es/permissions.htm). (Si utiliza un script para procesar múltiples archivos, solo necesitará tener acceso usted.)
    - Para los enlaces a archivos PNG o PDF, los usuarios deben descargar el permiso Image/PDF.
    - Para los enlaces a CSV, los usuarios deberán descargar el permiso de datos de resumen.
2. Sustituya el final de la URL del navegador de una vista con la extensión de archivo adecuada.
    
    Por ejemplo, cambie `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` por `http://<servername>/#/views/<workbook>/sheet**.png**`
3. Si desea filtrar una visita, añada un signo de pregunta tras la extensión de archivo, seguido por los [Parámetros de URL](https://help.tableau.com/current/pro/desktop/es-es/embed_structure.htm#Adding) que reflejan la estructura de datos de la vista.
    
    Por ejemplo, cambie `http://<servername>/#/views/<workbook>/sheet.png` por `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`