---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e8c30bf9d51aa4939ca4e1aa106301ad701b77ceffa086a191de0b2ba9bbce1
title: Crear jerarquías
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9462c0552c0f1ddd0505ef9691bbb4eea739bb2caaf2d0d4b33a69621d8b059
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Crear jerarquías

Cuando se conecta a una fuente de datos, Tableau separa automáticamente los campos de datos en jerarquías para que pueda desglosar fácilmente la visualización. También puede crear sus propias jerarquías personalizadas. Por ejemplo, si tiene un conjunto de campos llamados Región, Estado y País, puede crear una jerarquía con ellos para bajar rápidamente en los niveles de la visualización.

## Crear una jerarquía

Para crear una jerarquía:

1. En el panel **Datos**, arrastre un campo y suéltelo directamente encima de otro.  
    
    **Nota:** Cuando desee crear una jerarquía desde un campo que hay en una carpeta, haga clic con el botón derecho en el campo (Ctrl + clic en un Mac) y seleccione **Crear jerarquía**.
2. Cuando se le solicite, escriba el nombre para la jerarquía y haga clic en Aceptar.
3. Si lo necesita, arrastre cualquier otro campo a la jerarquía. Para cambiar el orden de los campos en la jerarquía, arrástrelos hasta una nueva posición.
    
    ![Crear jerarquías en el panel Datos.](/tableau/current/es-es/public/desktop/es-es/Img/hierarchies1.gif)
    
    ## Bajar y subir en una jerarquía
    
    Cuando se añade un campo de una jerarquía a la visualización, puede subir o bajar rápidamente en la jerarquía para ampliar o reducir el nivel de detalle.
    
    Para ascender o descender en una jerarquía en Tableau Desktop o en una creación web:
    
    - En la visualización, haga clic en el icono **+** o **\-** en el campo de la jerarquía.
        
        ![Crear una jerarquía en el estante Columnas.](/tableau/current/es-es/public/desktop/es-es/Img/hierarchy1.gif)
        
        Al editar o ver la visualización en Internet, tiene la opción de hacer clic en los iconos **+** o **\-** junto a una etiqueta de campo.
        
        ![Crear una jerarquía en la visualización](/tableau/current/es-es/public/desktop/es-es/Img/hierarchy2.gif)
    
    ## Eliminar una jerarquía
    
    Para eliminar una jerarquía:
    
    - En el panel **Datos**, haga clic con el botón derecho (Ctrl + clic en un Mac) en la jerarquía y seleccione Eliminar jerarquía.
        
        Los campos se eliminan de la jerarquía y esta desaparece del panel Datos.