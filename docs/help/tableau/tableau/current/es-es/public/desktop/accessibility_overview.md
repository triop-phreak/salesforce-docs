---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cda8c40d876da3b15054f349d61b760b4cb837bae09f182866240a2646269f6a
title: Crear vistas de datos aptas para la accesibilidad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5c302ac1e80742161a23fdc14119a51675b8b9a6dd71bd6f579e9202172837e
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear vistas de datos aptas para la accesibilidad

Puede utilizar Tableau para crear dashboards que cumplan las directrices de accesibilidad de contenido web (WCAG 2.2 AA). Esto resulta útil si desea que sus dashboards sean accesibles para el máximo de personas posible, o si su trabajo está sujeto a los requisitos de la [Sección 508 de los EE. UU.](https://www.section508.gov/) u otras leyes y normativas relacionadas con la accesibilidad. Esto comprende la creación de vistas accesibles para usuarios que utilizan lectores de pantalla, teclados en braille, navegación únicamente con el teclado, etc.

## Ver los controles compatibles con la accesibilidad

Puede usar Tableau Desktop para crear una vista accesible que incluya elementos que sigan las pautas de accesibilidad de contenido web (WCAG 2.2 AA) y luego publicar e insertar esa vista en una página web que cumpla de manera similar las WCAG 2.2 AA.

En el ejemplo siguiente se muestra una vista con un diagrama de dispersión e incluye varios elementos que mejoran la accesibilidad. Para obtener más información, consulte [Procedimientos recomendados para diseñar vistas accesibles](https://help.tableau.com/current/public/desktop/es-es/accessibility_best_practice.htm) y [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/public/desktop/es-es/accessibility_create_view.htm).

![Gráfico de diagrama de dispersión con llamadas de elementos accesibles numerados del 1 al 8](/tableau/current/es-es/public/desktop/es-es/Img/accessibility_callout1.png)  
Título (1), filtros de uno o varios valores (2), leyendas categóricas (3), subtítulos (4), pestañas (5), texto alternativo para visualizaciones (6), paleta para daltónicos (7), ventana Ver datos (8).  

**Nota:** La paleta Daltónico le puede ayudar a seleccionar colores que puedan reconocer los usuarios que tienen alguna discapacidad visual. Al asignar colores a distintos valores de dimensión, asegúrese de que proporcionen suficiente contraste y de que no estén demasiado cerca entre ellos en el espectro claro-oscuro.

## Compatibilidad adicional para las vistas accesibles

Además de los controles que aparecen en la imagen, Tableau también admite las siguientes funciones para crear vistas accesibles:

- Navegación con el teclado
- Contexto mediante programación para las tecnologías de asistencia (mediante roles ARIA)
- Texto equivalente para gráficos y visualizaciones
- Cumplimiento de las normas de contraste
- Texto alternativo para visualizaciones (Tableau Cloud versión 23.2 y posteriores)

## Recursos adicionales

Los siguientes recursos externos le pueden ser útiles a la hora de diseñar vistas aptas para la accesibilidad.

- [Directrices de accesibilidad de contenido web](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [Consejos y herramientas de contraste de color](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [Analizador de contraste de color](https://www.paciellogroup.com/resources/contrastanalyser/)

**Declinación de responsabilidades:** Aunque intentamos en la medida de lo posible garantizar que los vínculos a sitios web externos sean precisos, actualizados y relevantes, Tableau no se responsabiliza de que las páginas mantenidas por proveedores externos sean precisas y actuales. Póngase en contacto con el sitio externo para obtener respuestas a preguntas en relación con su contenido.

Para obtener información, directrices y ejemplos sobre cómo crear vistas accesibles, consulte los siguientes temas de esta sección.

## Otros artículos de esta sección