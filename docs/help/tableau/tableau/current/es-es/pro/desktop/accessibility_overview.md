---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9376ea2f9b7479ccb05f1ff420fdaa31f011095c5719fdc71ffcfba88fa9710a
title: Crear vistas de datos aptas para la accesibilidad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb73002b4d4ef25a31c85700e3273bdda1dbd5b914d9764c6c34c582c40a7ffd
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear vistas de datos aptas para la accesibilidad

Puede utilizar Tableau para crear dashboards que cumplan las directrices de accesibilidad de contenido web (WCAG 2.2 AA). Esto resulta útil si desea que sus dashboards sean accesibles para el máximo de personas posible, o si su trabajo está sujeto a los requisitos de la [Sección 508 de los EE. UU.](https://www.section508.gov/) u otras leyes y normativas relacionadas con la accesibilidad. Esto comprende la creación de vistas accesibles para usuarios que utilizan lectores de pantalla, teclados en braille, navegación únicamente con el teclado, etc.

## Ver los controles compatibles con la accesibilidad

Puede usar Tableau Desktop para crear una vista accesible que incluya elementos que sigan las pautas de accesibilidad de contenido web (WCAG 2.2 AA) y luego publicar e insertar esa vista en una página web que cumpla de manera similar las WCAG 2.2 AA.

En el ejemplo siguiente se muestra una vista con un diagrama de dispersión e incluye varios elementos que mejoran la accesibilidad. Para obtener más información, consulte [Procedimientos recomendados para diseñar vistas accesibles](https://help.tableau.com/current/pro/desktop/es-es/accessibility_best_practice.htm) y [Crear vistas aptas para la accesibilidad](https://help.tableau.com/current/pro/desktop/es-es/accessibility_create_view.htm).

![Gráfico de diagrama de dispersión con llamadas de elementos accesibles numerados del 1 al 8](/tableau/current/es-es/pro/desktop/es-es/Img/accessibility_callout1.png)  
Título (1), filtros de uno o varios valores (2), leyendas categóricas (3), subtítulos (4), pestañas (5), texto alternativo para visualizaciones (6), paleta para daltónicos (7), ventana Ver datos (8).  

**Nota:** La paleta Daltónico le puede ayudar a seleccionar colores que puedan reconocer los usuarios que tienen alguna discapacidad visual. Al asignar colores a distintos valores de dimensión, asegúrese de que proporcionen suficiente contraste y de que no estén demasiado cerca entre ellos en el espectro claro-oscuro.

## Compatibilidad adicional para las vistas accesibles

Además de los controles que aparecen en la imagen, Tableau también admite las siguientes funciones para crear vistas accesibles:

- Navegación con el teclado
- Contexto mediante programación para las tecnologías de asistencia (mediante roles ARIA)
- Texto equivalente para gráficos y visualizaciones
- Cumplimiento de las normas de contraste
- Autenticación al iniciar sesión en Tableau Server para las vistas incrustadas
- Texto alternativo para visualizaciones (Tableau Cloud versión 23.2 y posteriores)

**Nota:** Si usa una fuente de datos que requiere autenticación, puede insertar las credenciales de la fuente de datos cuando publique para evitar que se muestre la página de autenticación y hacerla más accesible. Para obtener información sobre cómo insertar credenciales para la fuente de datos, consulte [Establecer las credenciales para acceder a los datos publicados](https://help.tableau.com/current/pro/desktop/es-es/publishing_sharing_authentication.htm) y Definir el tipo de autenticación en la sección Contraseña insertada.

## Recursos adicionales

Los siguientes recursos externos le pueden ser útiles a la hora de diseñar vistas aptas para la accesibilidad.

- [Directrices de accesibilidad de contenido web](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [Consejos y herramientas de contraste de color](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [Analizador de contraste de color](https://www.paciellogroup.com/resources/contrastanalyser/)

**Declinación de responsabilidades:** Aunque intentamos en la medida de lo posible garantizar que los vínculos a sitios web externos sean precisos, actualizados y relevantes, Tableau no se responsabiliza de que las páginas mantenidas por proveedores externos sean precisas y actuales. Póngase en contacto con el sitio externo para obtener respuestas a preguntas en relación con su contenido.

Para obtener información, directrices y ejemplos sobre cómo crear vistas accesibles, consulte los siguientes temas de esta sección.

## Otros artículos de esta sección