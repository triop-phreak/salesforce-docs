---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a064fc7193d939b4fe1e942e7dc60ea1b3375dafe77957bc6e17426000dbd3e
title: Acerca de las actualizaciones de extracción de .tde a .hyper
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a2ee3591a541172fb5b9ed470ae26106bba2ed9bae19c8bf1dc880991ab1527
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[Saltar al contenido principal](#main-content)

# Actualización de la extracción a formato .hyper

En la versión 2018 de Tableau, presentamos el formato `.hyper` para extracciones de Tableau para reemplazar el antiguo formato `.tde`.El formato `.hyper` ha sido el formato estándar utilizado por Tableau para crear extracciones desde 2018, y la gran mayoría de las extracciones ahora son archivos `.hyper`A partir de principios de 2023, Tableau dejó de admitir el formato `.tde` en Tableau Cloud y Tableau Public.Para obtener más información sobre esta obsolescencia, consulte [esta publicación de la Comunidad de Tableau](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL).

## Fin de compatibilidad para archivos .tde

A partir de 2023, el formato `.tde` de las extracciones de Tableau quedó en desuso.Este formato fue reemplazado por el formato `.hyper` en 2018, pero siguió siendo válido para archivos cargados hasta marzo de 2023.

- Este cambio tuvo lugar para Tableau Cloud y Tableau Public a partir de marzo de 2023.
- A partir de la versión 2023.1.0 de Tableau Server, la carga de formatos `.tde` dejará de estar disponible.
- 2024.2 es la última versión de Tableau Desktop que admite libros de trabajo, fuentes de datos o marcadores basados en .tde.Las versiones 2024.3 y posteriores solo admiten el formato .hyper.

## Actualizar manualmente su extracción .tde con Tableau Desktop

Si gestiona las extracciones de forma local, puede actualizar manualmente la extracción `.tde` a extracción `.hyper` con Tableau Desktop.

**Nota:** Esta funcionalidad solo está disponible en Tableau Desktop 2024.2 y posteriores.

1. En Tableau Desktop, abra un libro de trabajo que utilice una extracción `.tde`.
2. Seleccione la fuente de datos de extracción desde el menú Datos y, a continuación, seleccione Extracción > Actualizar.
3. Seleccione Archivo > Guardar para guardar el libro de trabajo y completar la actualización de la extracción.