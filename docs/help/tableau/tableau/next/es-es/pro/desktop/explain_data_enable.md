---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 134810e9dbdcadd36384062bc9736eb38139bf7ff82c0bed262324157694be1c
title: Habilitar o deshabilitar Explique los datos para un sitio
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be813009242b1b589c6ca86820ab0c11082d865dd737322a79607bf00a808859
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
    
    - Seleccione Mostrar en la sección Disponibilidad de la guía de datos. Para obtener más información, consulte [Explorar los dashboards con la guía de datos](https://help.tableau.com/v0.0/pro/desktop/es-es/data_guide.htm).