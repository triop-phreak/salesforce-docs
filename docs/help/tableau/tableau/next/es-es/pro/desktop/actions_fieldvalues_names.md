---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 099530b9a5dbfcfa647fa2324de681ed6e823e88abcde4f81d10a788310dc42c
title: Uso de valores de campo y filtro en nombres de acciones
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49e1b43ce3e1ce408d2f069d6a97318fef1ca1c87ad131313d6d88cd658fe622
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
    
    ![Un menú muestra varias opciones para una acción de URL, con “Modo de envío” resaltado.](/tableau/next/es-es/pro/desktop/es-es/Img/parameter4.png)
    
    Este es un ejemplo terminado para una ejecución de acción desde un menú de descripción emergente:
    
    ![Una descripción emergente con un hipervínculo resaltado](/tableau/next/es-es/pro/desktop/es-es/Img/action_name.png)