---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13c756f44c2074289eea241095da70c5e1de581cb8a6acffc2871e9df6e7f947
title: Actualizar parámetros en una historia con datos de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b90b6d90ff0e15779372ae12311964e537c1562d8a28a3a53eea7092fc3a76d
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Actualizar parámetros en una historia con datos de Tableau

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Si ha agregado un parámetro a su dashboard y está usando Historias con datos, notará que hacer clic en el parámetro actualiza su visualización, pero no la historia. Esto sucede porque el parámetro no actualiza los datos subyacentes como lo hace un filtro.

Para actualizar su historia con datos de Tableau con los datos del parámetro, agregue un botón "actualizar" a su dashboard que actualice su historia para alinearla con su parámetro.

1. Cree una nueva hoja en su libro de trabajo.
2. Cree un campo calculado en la nueva hoja con la siguiente información:

> > Nombre: Actualizar
> > 
> > Contenido: "actualizar"

![Un campo calculado que se denomina "Actualizar" y contiene la palabra "actualizar"](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_parameter_calcfield.png)

1. Haga clic en Aceptar y luego arrastre el nuevo campo calculado (Actualizar) a su nueva hoja.
2. Haga clic con el botón derecho en el campo y haga clic en Mostrar encabezado para ocultar el encabezado.

![El menú abierto para Actualizar con "Mostrar encabezado" seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_parameter_showheader.png)

1. Elija una forma para su botón.

![El menú abierto para la Marca con Cuadrado seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_parameter_shape.png)

1. Regrese a su dashboard y arrastre la hoja que contiene el botón de actualización a su dashboard junto al parámetro.
2. Pase el cursor sobre el botón, seleccione Más opciones y haga clic en Título para ocultar el título.
3. Pase el cursor sobre el botón y haga clic en Usar como filtro.

![Se selecciona el objeto, se hace clic en el icono de filtro y se selecciona "Usar como filtro".](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_parameter_refreshfilter.png)

1. Ajuste su parámetro y luego haga clic en el nuevo botón de actualización. El botón actualiza su historia para alinearla con el parámetro.