---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 717a5ce32453cae80c75776a32f9ae0d0fc2b5c5a01fafee8ade3b64c058f62c
title: Usar relaciones para el análisis de datos de varias tablas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00a9549bbba77fe0c8001c0201c515008e90e588fe0a10472b10c29e4baa21d6
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Usar relaciones para el análisis de datos de varias tablas

Las tablas que arrastre al lienzo de la pestaña de la fuente de datos utilizan relaciones. Las relaciones son una forma flexible de combinar los datos para realizar análisis en Tableau.

Piense en una relación como un contrato entre dos tablas. Al crear una visualización con campos de estas tablas, Tableau recopila datos con ese contrato para crear una consulta con las uniones de columnas adecuadas.

Recomendamos usar las relaciones como primer método para combinar los datos, ya que hace que la preparación y el análisis de datos sean más fáciles e intuitivos. [Utilice uniones solo cuando lo necesite](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables). En este vídeo de 5 minutos encontrará la información básica sobre la creación de relaciones.

**Nota**: la interfaz para editar relaciones que se muestra en este vídeo difiere ligeramente de la versión actual, pero tiene la misma funcionalidad.

Obtenga más información sobre cómo funcionan las relaciones en estas publicaciones del blog de Tableau:

- [Relaciones, parte 1: introducción al nuevo modelado de datos en Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relaciones, parte 2: consejos y trucos](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relaciones, parte 3: hacer preguntas en varias tablas relacionadas](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Vea también podcasts de vídeo sobre relaciones de [Action Analytics](https://action-analytics.com/library/), como [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Haga clic en "Video Podcast" en [Library](https://action-analytics.com/library/) para ver más.

En la versión 2024.2 de Tableau y posteriores, el modelo de datos de Tableau admite análisis multivariante y dimensiones compartidas a través de relaciones multifactor. Para obtener más información, consulte [Acerca de los modelos de datos de relaciones multifactor](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_multiple_base_tables.htm), [Cuándo utilizar un modelo de relación multifactor](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_when_to_use.htm), y [Construir un modelo de datos de relaciones multifactor](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_build.htm).

¿Quiere crear una nueva fuente de datos y un libro de trabajo?

Arrastre una tabla al lienzo de la página de fuente de datos para empezar a crear la fuente de datos.

Una fuente de datos se puede basar en una sola tabla que contenga todos los campos de dimensión y medida que necesita para el análisis.

![Modelo de datos con análisis de una sola tabla.](/tableau/current/es-es/public/desktop/es-es/Img/data_model_singletableanalysis.gif)

O bien, puede crear una fuente de datos de varias tablas arrastrando más tablas y definiendo sus relaciones.

![Crear una relación de datos en el panel de fuente de datos.](/tableau/current/es-es/public/desktop/es-es/Img/data_model_createrelationship.gif)

Vea este vídeo de 1 minuto sobre cómo empezar a usar las relaciones.

**Nota**: la interfaz para editar relaciones que se muestra en este vídeo difiere ligeramente de la versión actual, pero tiene la misma funcionalidad.

Para obtener más información sobre el uso de relaciones, consulte [Relacione sus datos](https://help.tableau.com/current/pro/desktop/es-es/relate_tables.htm), [Diferencias entre relaciones y uniones](https://help.tableau.com/current/public/desktop/es-es/datasource_relationships_learnmorepage.htm), [El modelo de datos de Tableau](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel.htm) y [Crear y definir relaciones](https://help.tableau.com/current/pro/desktop/es-es/relate_tables.htm#create-and-define-relationships).

Para obtener más información, consulte [Novedades sobre las fuentes de datos y el análisis](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_whatschanged.htm) y [Preguntas sobre las relaciones, el modelo de datos y las fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_faq.htm).

¿Quiere abrir un libro de trabajo o una fuente de datos más antiguos?

Al abrir un libro de trabajo o fuente de datos anteriores a la versión 2020.2 en esta versión, la fuente de datos aparecerá como una única tabla lógica en el lienzo, con el nombre "Datos migrados" o el nombre de la tabla original. Los datos se conservarán y podrá utilizar el libro de trabajo como lo hizo anteriormente.

![Si la fuente de datos contenía varias tablas con uniones de filas o columnas, la tabla lógica única aparecerá con el nombre "Datos migrados".](/tableau/current/es-es/public/desktop/es-es/Img/data_model_migrated_data.gif)

Para ver las tablas físicas que componen la tabla lógica única, haga doble clic en la tabla lógica para abrirla en la capa física. Verá sus tablas físicas subyacentes, incluidas las uniones de filas o columnas.

Para obtener más información, consulte [Novedades sobre las fuentes de datos y el análisis](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_whatschanged.htm) y [Preguntas sobre las relaciones, el modelo de datos y las fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_datamodel_faq.htm).