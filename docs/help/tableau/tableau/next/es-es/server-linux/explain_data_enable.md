---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e7efe6faa45b92457b9b3d64c36d1d7c686f490263948aa8ae3bde938262d4f
title: Habilitar o deshabilitar Explique los datos para un sitio
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 336ab995385bb6228cb5e71ec404e74aa1b7c689e5822936e66de01aea636811
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Habilitar o deshabilitar Explique los datos para un sitio

Explique los datos está habilitado para los sitios de forma predeterminada, pero los administradores de Tableau pueden deshabilitarlo.

1. Vaya a la configuración general del sitio.
2. (Solo Tableau Server) En la sección Creación web, seleccione Permitir a los usuarios editar libros de trabajo en su navegador.
3. En la sección Disponibilidad de Explique los datos, seleccione una de estas opciones:
    
    - Habilitar permite a los usuarios Creator y Explorer con los permisos adecuados ejecutar Explique los datos en modo de edición. Permite a todos los usuarios con los permisos adecuados ejecutar Explique los datos cuando está habilitado para el modo de visualización.
    - Deshabilitar evita que todos los usuarios ejecuten Explique los datos o accedan a la configuración de Explique los datos en los libros de trabajo.
4. Si desea utilizar Explique los datos en Tableau Cloud y Tableau Server 2023.3 y versiones posteriores:
    
    - Seleccione Mostrar en la sección Disponibilidad de la guía de datos. Para obtener más información, consulte [Explorar los dashboards con la guía de datos](https://help.tableau.com/v0.0/server-linux/es-es/data_guide.htm).