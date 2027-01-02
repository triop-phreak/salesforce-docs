---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 322db502f3ef9f7be99aacd38e3c5de0d3d550653a64a1d8faa47bd7b63dd747
title: Editar alias primario
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0087ac462d88e213dc99746aaedef63425c0dce4d0b91483da4c19fcc51ff1c9
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Asignar un alias a valores de campo utilizando la combinación de datos

La combinación de datos es un método para unir datos. Para esta función, se complementan los datos de la fuente de datos primaria con los de la secundaria.

El alias es el nombre alternativo que puede asignar a un valor en un campo de dimensión. Puede utilizar los alias para cambiar el nombre de valores específicos en una dimensión. Esta operación puede ser útil si desea mostrar en su vista unos valores de dimensión más relevantes o descriptivos que los de los datos originales.

Puede usar la combinación de datos como método para volver a asignar alias a los valores de una fuente de datos empleando valores de campos de otra fuente de datos. Para ello, debe haber un campo en la fuente de datos secundaria que contenga alias para un campo de la fuente de datos primaria.

Por ejemplo, suponga que tiene una fuente de datos primaria que contiene información sobre fruta, incluidos los nombres de la fruta y los valores de los códigos asociados con la fruta. Una fuente de datos secundaria contiene un campo con valores de códigos más descriptivos.

<table><colgroup></colgroup><tbody><tr><td><b>Fuente de datos primaria</b><table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Fruta</b></td><td><b>ID de fruta</b></td></tr><tr><td>Manzana</td><td>M</td></tr><tr><td>Plátano</td><td>P</td></tr></tbody></table></td><td><b>Fuente de datos secundaria</b><table class="table--plain"><colgroup><col></colgroup><tbody><tr><td><b>ID alternativo</b></td></tr><tr><td>MAN</td></tr><tr><td>PLAN</td></tr></tbody></table></td></tr></tbody></table>

Cuando reasigna un alias a un campo de la fuente de datos primaria, puede crear una vista que reemplace los valores de los códigos originales con otros más descriptivos.

**Nota:** después de usar la fuente de datos secundaria para proporcionar alias para la fuente de datos primaria, ya no necesita la fuente de datos secundaria y puede cerrarla.

### Para unir por alias valores del campo

1. Configure las fuentes de datos primaria y secundaria y establezca una relación entre ellas. Para obtener más información, consulte [Combinar datos](https://help.tableau.com/current/public/desktop/es-es/multiple_connections.htm#step4relationships). Las fuentes de datos que se usan en este ejemplo son Frutería e ID alternativo.
    
    ![Un panel Datos con el valor Puesto de frutas seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/blending_editprimaryalias_ex_main.png)
2. Seleccione la fuente de datos primaria en el panel Datos y después arrastre a la vista el campo que quiera unir por alias.
    
    En este ejemplo, Frutería es la fuente de datos primaria.
3. Seleccione la fuente de datos secundaria en el panel Datos y arrastre a la vista el campo que contenga la información de alias.
    
    En este ejemplo, ID alternativo es la fuente de datos secundaria. **Nota:** el campo que use para unir por alias los valores de campo de la fuente de datos primaria no puede ser el campo vinculable que usa para enlazar las fuentes de datos primaria y secundaria.
    
    En este ejemplo, el campo ID alternativo de la fuente de datos secundaria contiene la información de unión por alias que necesita el campo Frutería de la fuente de datos primaria.
    
    ![Una tabla que muestra los identificadores de frutas y sus identificadores alternativos.](/tableau/current/es-es/public/desktop/es-es/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. Haga clic con el botón derecho (control-clic en un Mac) en el campo de la fuente de datos secundaria y seleccione Editar alias primario.
    
    Los valores de la fuente de datos primaria deben tener valores de alias correspondientes en la fuente de datos secundaria. Un asterisco bajo Tiene alias confirma que las fuentes de datos tienen valores de alias coincidentes.
    
    ![Un cuadro de diálogo para editar alias de un ID de fruta.](/tableau/current/es-es/public/desktop/es-es/Img/blending_editprimaryalias_ex_dialog.png)

**Nota:** Si no se muestran asteriscos bajo Tiene alias, la fuente de datos secundaria no tiene alias que coincidan con los valores de campo en la fuente de datos primaria, o bien hay más de un valor de campo en la fuente de datos primaria con el mismo alias que aparece en la fuente de datos secundaria. En estos casos, no se puede asignar alias a los valores de campo de la fuente de datos primaria con datos de la secundaria.

6. Haga clic en Aceptar. Los valores de alias de la fuente de datos secundaria sustituirán a los de la fuente de datos primaria. En este ejemplo, los valores de código más descriptivos del campo ID alternativo sustituyen a los valores del campo ID de frutería.
    
    ![Un dashboard con filas de ID de fruta e ID alternativa.](/tableau/current/es-es/public/desktop/es-es/Img/blending_editprimaryalias_ex_aliased.png)
7. (Opcional) Seleccione la fuente de datos secundaria en el menú Datos y seleccione Cerrar.