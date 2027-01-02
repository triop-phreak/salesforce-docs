---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 293f5faa763b4ebdc77f837ca6ea11de578b88ccda03c686e3800824117689e9
title: Habilitar o deshabilitar Pregunte a los datos para un sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ff37cc49d031f5ffa07f5c464cd513a45f26106a76d44aeec9e2534571cc553
description: Cambios importantes para Pregunte a los datos y Métricas
products:
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Habilitar o deshabilitar Pregunte a los datos para un sitio

**Cambios importantes para Pregunte a los datos y Métricas**

Las funcionalidades Pregunte a los datos y Métricas de Tableau se retiraron de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2. Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau AI y Tableau Pulse están reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-gpt)

Pregunte a los datos está habilitado para los sitios de forma predeterminada, pero los administradores de Tableau pueden deshabilitarlo.

1. Vaya a la configuración general del sitio.
2. (Solo Tableau Server) En la sección Creación web, seleccione Permitir a los usuarios editar libros de trabajo en su navegador.
3. En la sección Disponibilidad de Pregunte a los datos, seleccione una de estas opciones:
    
    - Habilitado permite la creación de lentes de Pregunte a los datos para todas las fuentes de datos publicadas.
    - Deshabilitado oculta Pregunte a los datos en todo el sitio, al tiempo que conserva la información sobre las lentes creadass previamente para que puedan restaurarse si se vuelve a habilitar Pregunte a los datos.

**Nota:** A partir de la versión 2019.4.5, los administradores de Tableau Server pueden configurar que la opción Pregunte a los datos esté habilitada de forma predeterminada.