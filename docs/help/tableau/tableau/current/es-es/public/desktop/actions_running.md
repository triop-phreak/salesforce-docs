---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0fb479cfac58dc60963231935b107f6d2e546f32253d51da30a297eb847efc8
title: Ejecutar acciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2555b31c3ccb840153edb2426b9d8a96c271cbbda0e59df40ff00808c5767bce
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Ejecutar acciones

Según cómo se cree la acción, se puede ejecutar una acción mediante uno de los tres métodos siguientes:

- Situar: coloque el puntero sobre una marca en la vista para ejecutar la acción. Esta opción es adecuada para acciones de resalto y de filtro dentro de un dashboard.
- Seleccionar: haga clic en una marca de la vista para ejecutar la acción. Esta opción es adecuada para todos los tipos de acciones.
- Menú: en Tableau Desktop, haga clic con el botón derecho (Control y clic en un Mac) en una marca seleccionada en la vista y, a continuación, seleccione una opción del menú contextual. En Tableau Server o Tableau Cloud, haga clic con el botón izquierdo (haga clic en Mac) en una marca seleccionada en la vista para ver el menú contextual. Esta opción es adecuada para acciones de filtro y de URL.

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">Situar</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">Seleccionar</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">Menú</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/actions2.png" style="text-align: center;" alt="Un diagrama de dispersión con dos grupos de puntos."></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/actions4.png" style="text-align: center;" alt="Un diagrama de dispersión con dos grupos de puntos y un cursor que selecciona una marca."></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/actions1.png" style="text-align: center;" alt="Descripción emergente con el nombre del producto, modo de envío, beneficio y calidad."></td></tr></tbody></table>

Los vínculos no siempre son visibles en todas las hojas de trabajo y marcas. Como los vínculos se asignan a campos específicos en la fuente de datos, solo estarán disponibles en las hojas de trabajo que usen los campos asignados. Por ejemplo, si agrega un hipervínculo que use Latitud y Longitud como parámetros en el vínculo, este solo estará disponible en las hojas de trabajo que usen Latitud y Longitud en la vista. Además, el vínculo solo está disponible en las marcas y encabezados que contengan valores relevantes.