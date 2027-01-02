---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2921b81e07db63bc4fe93017126b60bae7956bf7221da3a7faeffcaba5d44e26
title: Crear alias para cambiar el nombre de los miembros en la vista
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 063388bc6ed2638497ad0df4302dca7e49f7b7e9f44c4170fac3711bd9a0edef
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Crear alias para cambiar el nombre de los miembros en la vista

Puede crear alias (nombres alternativos) para los miembros de una dimensión, de modo que sus etiquetas aparezcan de otra forma en la vista.

Los alias solo se pueden crear para los miembros de las dimensiones discretas (no se pueden crear para las dimensiones continuas, las fechas ni las medidas).

## Crear un alias

1. En el panel Datos, haga clic con el botón derecho en una dimensión y seleccione Alias.
    
    ![Un menú desplegable que proporciona opciones para agregar a la hoja, duplicar, renombrar, ocultar, crear alias, convertir a medida, cambiar el tipo de datos y asignar una función geográfica.](/tableau/current/es-es/pro/desktop/es-es/Img/datasource_edit_alias.png)
    
    **Consejo**: si la opción **Alias** no aparece en el cuadro de diálogo, compruebe que no está conectado a una fuente de datos publicada y que el campo que está intentando nombrar es una dimensión discreta.
2. En el cuadro de diálogo Editar alias, en **Valor (alias)**, seleccione un miembro y escriba un nombre nuevo.
    
    ![Ventana Editar alias con la columna Valor (Alias) resaltada y alias indicados para tres valores.](/tableau/current/es-es/pro/desktop/es-es/Img/datasaource_edit_alias3.png)
    
    **Consejo**: para restablecer los nombres originales de los miembros, haga clic en Borrar alias.
3. Para guardar los cambios:
    
    - En Tableau Desktop, haga clic en **Aceptar**.
    - En Tableau Server o Tableau Cloud, haga clic en el icono **X** situado en la esquina superior derecha del cuadro de diálogo.

Al añadir el campo a la vista, los nombres de los alias se mostrarán como etiquetas en la vista. Por ejemplo:

![Gráfico de barras de ventas por segmento.](/tableau/current/es-es/pro/desktop/es-es/Img/datasource_edit_alias2.png)

## Cuando la opción Alias no está disponible

### Las medidas no se pueden volver a nombrar

Tableau no permite que se vuelvan a nombrar las medidas, ya que esto implicaría modificar los propios valores de datos. Si tiene un campo en los datos que contiene valores como _0_ y _1_, pero que realmente codifica información como _no_ y _sí_, Tableau lo interpretará como una medida continua. Puede convertirlo en una dimensión discreta y, a continuación, volver a nombrar los valores. Para obtener más información acerca de las diferencias entre discreto y continuo, y dimensiones y medidas, consulte:

- [Dimensiones y medidas, azul y verde](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm)
- [Convertir una medida en una dimensión](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles_convertdimtomeas.htm)
- [Convertir campos a discretos o continuos](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles_convertdisctocont.htm)

### Fuentes de datos publicadas

Como alternativa, es posible que falte la opción Alias en una dimensión discreta porque está conectado a una fuente de datos publicada. Al usar una fuente de datos publicada, no es posible crear ni editar alias. Solo puede cambiar los alias de los campos que cree en el libro de trabajo. Puede editar los alias del campo Nombres de medida en la fuente de datos publicada salvo si se configuraron antes de su publicación. Si no publicó la fuente de datos, puede duplicar el campo (haga clic con el botón derecho > **Duplicar**) y editar el alias en el duplicado sin restricciones.