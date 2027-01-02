---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2f714644ad138436af3a5caae71354a875741eb1f6bb3d12c6608943258f8a0
title: Agrupe los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/sortgroup_groups_creating.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/sortgroup_groups_creating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e9a2247517048ad6ddba287b9b54f5fb931b7a99db896b63f08016bc6b8f830
description: Create groups to combine related members in a field.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Agrupe los datos

Puede crear un grupo y combinar miembros relacionados en un campo.Por ejemplo, si trabaja con una vista que muestra puntajes de prueba promedio por asignatura principal, es posible que necesite agrupar algunas asignaturas principales para crear categorías de asignaturas principales.Inglés e historia se pueden combinar en un grupo llamado Asignaturas principales de humanidades, mientras que biología y física se pueden agrupar como Asignaturas principales de ciencia.

Los grupos resultan útiles para corregir errores de datos (por ejemplo, combinar CA, Calif. y California en un punto de datos) y para responder preguntas del tipo "qué pasa si" (por ejemplo, "¿Qué pasa si combino las regiones este y oeste?).

## Crear un grupo

Hay varias maneras de crear un grupo.Puede crear un grupo a partir de un campo en el panel **Datos** o seleccionando datos en la vista y, a continuación, haciendo clic en el icono del grupo.

### Crear un grupo seleccionando datos en la vista

1. En la vista, seleccione uno o más puntos de datos y, a continuación, en la descripción emergente que se muestra, haga clic en el icono del grupo ![Un icono de clip adjunto y un icono de menú contextual.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc1.png).
    
    **Nota:**: También puede seleccionar el icono del grupo en la barra de herramientas en la parte superior del área de trabajo.
    
    Si hay varios niveles de detalle en la vista, debe seleccionar un nivel para agrupar los miembros.Puede seleccionar agrupar todas las dimensiones o solo una.

### Crear un grupo a partir de un campo en el panel Datos

1. En el panel **Datos**, haga clic con el botón derecho en un campo y seleccione **Crear** > **Agrupar**.
    
    ![Un campo en el panel Datos con un menú contextual que muestra dónde agrupar campos o crear un campo calculado.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc4.png)
2. En el cuadro de diálogo Crear grupo, seleccione varios miembros que desee agrupar y, a continuación, haga clic en Agrupar.
    
    ![Un cuadro de diálogo de edición de grupo con tres grupos: almacenamiento, suministros y tablas.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc6.png)

Los miembros seleccionados se combinarán en un solo grupo.Un nombre predeterminado se crea al usar los nombres de los miembros combinados.

Para cambiar el nombre de un grupo, selecciónelo en la lista y haga clic en Cambiar nombre.

**Consejo**: Puede buscar miembros usando la opción **Buscar** cerca de la parte inferior derecha del cuadro de diálogo.(solo Tableau Desktop)

![Un cuadro de diálogo de edición de grupo.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc7.png)

## Incluir otro grupo

Cuando crea grupos en Tableau, dispone de la opción de agrupar todos los miembros restantes o no agrupados en otro grupo.

La opción Incluir otros resulta útil para destacar determinados grupos o para comparar grupos específicos con todo lo demás.Por ejemplo, si tiene una vista que muestra la categoría de producto ventas frente a ingresos, es posible que quiera destacar las categorías de rendimiento alto y bajo en la vista y agrupar el resto de categorías en "Otro" grupo.

<table><colgroup><col><col></colgroup><tbody><tr><th>Incluye otro</th><th>No incluye otro</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/ad-hoc24.png" alt="Se utiliza un diagrama de dispersión para ilustrar la correlación entre las ganancias y las ventas entre tres categorías de artistas: alto, bajo y otros."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/ad-hoc25.png" alt="Un diagrama de dispersión ilustra la correlación entre las ganancias y las ventas en ocho categorías de productos."></td></tr></tbody></table>

**Para incluir otro grupo:**

1. En el panel **Datos**, haga clic con el botón derecho en el campo del grupo y seleccione Editar grupo.
2. En el cuadro de diálogo Editar grupo, seleccione Incluir "Otros".
    
    ![Un cuadro de diálogo de edición de grupo con una lista de tres grupos: Otros, Alto rendimiento y Bajo rendimiento.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc23.png)

## Editar un grupo

Después de haber creado un campo agrupado, puede agregar y quitar miembros de los grupos, crear nuevos grupos, cambiar los nombres de los grupos predeterminados y cambiar el nombre del campo agrupado.Puede hacer algunos cambios directamente en la vista y otros mediante el cuadro de diálogo Editar grupo.

**Para añadir miembros a un grupo existente:**

- En el panel **Datos**, haga clic con el botón derecho en el campo del grupo y, a continuación, haga clic en Editar grupo.
    
    ![Un campo en el panel Datos con un menú contextual que muestra dónde seleccionar Editar grupo.](/tableau/current/es-es/public/desktop/es-es/Img/ad-hoc8.png)
- En el cuadro de diálogo Editar grupo, seleccione uno o más miembros, y arrastre y suéltelos en el grupo que desee.
- Haga clic en Aceptar.

**Para eliminar miembros de un grupo existente:**

- En el panel **Datos**, haga clic con el botón derecho en el campo del grupo y, a continuación, haga clic en Editar grupo.
- En el cuadro de diálogo Editar grupo, seleccione uno o más miembros y, a continuación, haga clic en Desagrupar.
    
    Los miembros se eliminan del grupo actual.Si tiene otro grupo, los miembros se añadirán a él.
- Haga clic en **Aceptar**.

Para crear un nuevo grupo en un campo de grupo:

- En el panel **Datos**, haga clic con el botón derecho en el campo del grupo y, a continuación, haga clic en Editar grupo.
- En el cuadro de diálogo Editar grupo, seleccione uno o más miembros y, a continuación, haga clic en Agrupar.
- Haga clic en Aceptar.

**Nota:** Para cambiar el nombre de un grupo, seleccione el grupo en el cuadro de diálogo Editar grupo y, a continuación, haga clic en **Cambiar nombre**.

## Consulte también

[Asignar color a una vista usando grupos](https://help.tableau.com/current/public/desktop/es-es/sortgroup_groups_editing.htm)

[Corregir errores de datos o combinar miembros de dimensión mediante la agrupación de datos](https://help.tableau.com/current/public/desktop/es-es/sortgroup_groups.htm)

## Otros artículos de esta sección