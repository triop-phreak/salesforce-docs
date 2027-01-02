---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a4ffe0bb4281eda98f5ed818d3b3917ef8fdc454e075f92fbc911418531405a
title: Acciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfc23d8320de66b956eee28660b7e9a8dd127a60d86fc695882f270c4e689398
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Acciones

Añada contexto e interactividad a sus datos utilizando acciones. Los usuarios interactúan con sus visualizaciones seleccionando marcas o pasando el cursor sobre ellas, o seleccionando un vínculo en un menú de descripción emergente. Las acciones que configure pueden activarse con la navegación o los cambios en la vista.

Por ejemplo, en un dashboard donde se muestren ventas de propiedades por vecindario, las acciones pueden mostrar información relevante del vecindario seleccionado. Si selecciona un vecindario en una vista, se puede resaltar un mapa, filtrar una lista de casas y abrir una página web con datos censales relevantes. Para ver información y ejemplos relacionados, consulte [A Rough Guide to Dashboard Actions](https://public.tableau.com/en-us/s/blog/2015/06/rough-guide-dashboard-actions) (Guía básica de las acciones de dashboard) en el blog de Tableau Public.

## Tipos de acciones

Existen varios tipos de acciones, cada una con un propósito diferente:

- **Filtro**. Utilice los datos de una vista para filtrar datos en otra.
- **Resaltar**. Resalte marcas de interés atenuando las demás.
- **Ir a URL**. Cree hipervínculos a recursos externos (por ejemplo, una página web o un archivo).
- **Ir a la hoja**. Simplifique la navegación a otras hojas de trabajo, dashboards o historias del mismo libro de trabajo.
- **Modificar parámetro**. Permite a los usuarios cambiar los valores del parámetro interactuando directamente con las marcas de una visualización.
- **Cambiar valores de conjunto**. Permite a los usuarios cambiar los valores de un conjunto interactuando directamente con las marcas de una visualización.

## Orden de operaciones

Tableau ejecuta las acciones en un orden específico:

1. Parámetro
2. Conjunto
3. Filtro
4. Ir a la hoja
5. Resaltar
6. Ir a URL

Dentro de cada tipo, las acciones se realizan en orden alfabético. Es decir, si hay dos acciones de filtrado, se realiza _"Acción de filtrado"_ antes de _"Esto es un filtro"_.

## Otros artículos de esta sección