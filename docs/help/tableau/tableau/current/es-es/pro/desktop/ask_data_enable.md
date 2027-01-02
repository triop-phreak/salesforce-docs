---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 312fb22a4923d65a968e17603f90ee6d61491cb51de258590a60003143fcc470
title: Habilitar o deshabilitar Pregunte a los datos para un sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 222ee6df634fc4b6626d08b88d1ddff385c5bfe856e568b80b2dc0c119535e0e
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