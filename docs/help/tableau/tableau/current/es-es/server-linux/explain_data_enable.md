---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94cb977f5b691dc8dd34f1e0cf617bbe5add7c08262e83e4cc13281f294d1e66
title: Habilitar o deshabilitar Explique los datos para un sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0ad5eb98e1aebbd395c2302e6f288aaf1b47bc4883fdf020885c6e7d73ca6b4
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
    
    - Seleccione Mostrar en la sección Disponibilidad de la guía de datos. Para obtener más información, consulte [Explorar los dashboards con la guía de datos](https://help.tableau.com/current/server-linux/es-es/data_guide.htm).