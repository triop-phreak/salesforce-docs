---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f371117e592205056d15df74a5aaa0ece3fd565a4c3f08283603d26f4a8e229
title: Uso de valores de campo y filtro en nombres de acciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee1468420e736f55addcc069c52d67baec52dfda6dec14dc94c99d95ca795e49
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Uso de valores de campo y filtro en nombres de acciones

Además de usar valores de campo, de parámetro y de filtro en las direcciones URL, se puede usar esta información como variables en los nombres de acción. El nombre de la acción se muestra en el menú contextual al abrir una acción mediante el menú. Usar variables de campo y de filtro en el nombre es útil para hacer que la acción sea específica de la marca seleccionada. En una vista donde se muestre información sobre propiedades inmobiliarias, se puede asignar un nombre a una acción de URL “Mostrar imagen por satélite de <dirección>”. Si hace clic con el botón derecho en una marca específica (o presiona la tecla Control y hace clic en un Mac), se reemplazará la categoría <Dirección> por el valor de ubicación asociado con la marca.

1. En el cuadro de diálogo Agregar acción, comience a escribir el nombre de la acción.
2. Coloque el cursor donde desee insertar el valor de campo o de filtro.
3. Haga clic en la flecha a la derecha del cuadro de texto y seleccione el campo o filtro que desee agregar como variable. El nombre de campo o filtro se agrega entre corchetes angulares.
    
    ![Un menú muestra varias opciones para una acción de URL, con “Modo de envío” resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/parameter4.png)
    
    Este es un ejemplo terminado para una ejecución de acción desde un menú de descripción emergente:
    
    ![Una descripción emergente con un hipervínculo resaltado](/tableau/current/es-es/public/desktop/es-es/Img/action_name.png)