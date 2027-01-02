---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae854b9f3c0d63c48d357043c9b2fe4d169c13e7c83d5d59cb1ffea52898d2b0
title: Actualización de extractos en Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2cf9243ca0063c540f4a1d3108afe1f0d71d39dda4f1eee4279c9def28d8e5c
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Actualizar fuentes de datos del servidor que usan extracciones

Tiene las siguientes opciones para actualizar fuentes de datos de extracción que se hayan publicado en Tableau Server o Tableau Cloud:

- **Opción 1:** puede añadir la fuente de datos o un libro de trabajo conectado a ella a un programa de actualización en Tableau Server o Tableau Cloud (solo fuentes de datos basadas en la nube).
- **Opción 2:** puede actualizar la fuente de datos en Tableau Desktop y, luego, volver a publicarla.
- **Opción 3:** puede actualizar o añadir la fuente de datos en Tableau Server o Tableau Cloud, desde Tableau Desktop, sin antes actualizar ni añadir la extracción en Tableau Desktop.

El resto de este tema describe la tercera opción.

## Actualizar las extracciones de Tableau Server o Tableau Cloud desde Tableau Desktop

Antes de intentar actualizar una fuente de datos de extracción en Tableau Server o en Tableau Cloud, compruebe que Tableau Desktop está conectado a una fuente de datos publicada. Puede comprobar que Tableau Desktop se ha conectado a una fuente de datos publicada usando el icono de Tableau Server que se encuentra junto al nombre de la fuente de datos en el panel Datos:

![Fuente de datos de ejemplo de Supertienda en el servidor.](/tableau/current/es-es/pro/desktop/es-es/Img/DataSourceOnServer.png)

Para actualizar la fuente de datos publicada, haga lo siguiente:

1. En el panel Datos de Tableau Desktop, haga clic con el botón derecho (control clic en un Mac) en la fuente de datos.
2. Seleccione Servidor de datos de Tableau y elija una de las siguientes opciones:

- Editar servidor y ruta de acceso al sitio
    
    Si ha cambiado la ubicación de la fuente de datos en Tableau Server o Tableau Cloud, elija esta opción para que Tableau Desktop apunte a la nueva ubicación, la correcta.
- Actualizar desde fuente
    
    Actualiza el extracto (completo o incremental) con los datos originales.
    
    Este comando solo está disponible para los extractos que incluyen una conexión a los datos originales. Si se conectó directamente a un archivo de extracción (.hyper) y después lo publicó, no se incluirá la conexión a los datos originales y, por lo tanto, esta opción no estará disponible.
- Anexar desde fuente de datos
    
    Actualiza el extracto desde otra fuente de datos abierta (y compatible). Si se conectó directamente a un archivo de extracción (.hyper) y después lo publicó, no se incluirá la conexión a los datos originales y, por lo tanto, esta opción no estará disponible.

**Nota:** Si ve la opción de Servidor de datos de Tableau pero los comandos del submenú no están disponibles, quiere decir que la fuente de datos existe en el servidor, pero no es un extracto.

También es posible actualizar un extracto en Tableau Server mediante el uso de una utilidad de línea de comando. Para obtener más información, consulte [Utilidad de línea de comando de extracción de datos de Tableau](https://help.tableau.com/current/pro/desktop/es-es/extracting_TDE.htm).