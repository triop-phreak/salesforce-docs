---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b1d7e999c38c8bafd88010317520d8b069bc2e2ae8e0713f38f8607882c734e
title: Copiar pasos, acciones y campos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_copy_reuse_steps.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_copy_reuse_steps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10c000a0ec7521be7c2ca86d7affa083237de109c3f8260d9e1ae902d39118b0
description: Copy and reuse steps, actions, and fields across Tableau Prep flows.
---
[Saltar al contenido principal](#main-content)

# Copiar pasos, acciones y campos

**Nota:** a partir de la versión 2020.4.1, puede crear y editar flujos en Tableau Server y Tableau Cloud. El contenido de este tema se aplica a todas las plataformas, a menos que se especifique lo contrario. Para obtener más información acerca de la creación de flujos en la web, consulte **Tableau Prep en la web** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_web_auth.htm) y [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_web_auth.htm).

Al limpiar los datos, suele realizar las mismas acciones u operaciones de limpieza una y otra vez en todo el flujo. Para ayudarle a limpiar sus datos y a darles forma de una manera más eficaz, puede copiar y pegar operaciones o acciones en todo su flujo, o incluso copiar los pasos seleccionados o los grupos y guardarlos para que pueda realizar una acción u operación de limpieza una vez y luego volver a usarla donde la necesite. Incluso puede duplicar campos para experimentar con diferentes operaciones de limpieza.

Para obtener más información acerca de la creación de grupos en el flujo, consulte [Agrupar pasos](https://help.tableau.com/current/prep/es-es/prep_build_flow.htm#group_steps)

## Copiar y pegar pasos

Copie uno o varios pasos para usarlos en otra zona del mismo flujo. Esta opción no está disponible para los pasos de entrada que incluyan una unión de filas en el paso de entrada.

1. En el panel de flujo, seleccione uno o más pasos o grupos del flujo.
2. Haga clic con el botón derecho del ratón o Ctrl + clic (Mac) en el paso y seleccione Copiar.
    
    ![El menú de clic derecho para un paso en un panel de flujo de Tableau Prep con la opción Copiar resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_copy1.png)
3. Para pegar los pasos copiados, realice una de las siguientes acciones:
    
    - Sitúe el cursor sobre un paso o línea de flujo hasta que aparezca el icono ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png), haga clic en él y seleccione Pegar en el menú.
    - Haga clic con el botón derecho o Ctrl + clic (MacOS) en cualquier espacio en blanco del lienzo y haga clic en Pegar.
    
    ![La opción Pegar al crear un flujo.](/tableau/current/es-es/prep/es-es/Img/prep_paste1.png)
4. Si ha pegado los pasos en el espacio en blanco del flujo, arrastre y suelte los pasos en el punto del flujo en el que quiera colocarlos. Si añade pasos al final de un paso de flujo, se añadirán automáticamente al final del paso. Si inserta pasos entre pasos de flujo, colóquelos en el orden que desee en el flujo y corrija los posibles errores.
    
    Puede eliminar líneas de flujo o mover los pasos si lo necesita. Por ejemplo, para conectar un paso a los pasos copiados, elimine la línea de flujo existente si existe, luego arrastre el paso existente al nuevo paso y suéltelo en Añadir.
    
    ![Se están eliminando líneas de flujo.](/tableau/current/es-es/prep/es-es/Img/prep_paste_fix.png)
    
    Para obtener más información sobre la organización del flujo, consulte [Reorganizar el diseño del flujo](https://help.tableau.com/current/prep/es-es/prep_build_flow.htm#move_steps).

## Copiar y pegar operaciones de limpieza

Puede copiar y pegar operaciones de limpieza en el mismo flujo para reutilizar sus acciones utilizando una de las siguientes opciones:

- Copie una operación del panel Cambios en un paso y péguelo en el panel Cambios para el mismo paso o uno distinto para aplicar esa misma operación en ese paso.
- Arrastre y suelte una operación del panel Cambios y suéltelo en otros campos en el panel Perfil para ese paso para aplicar esa operación en varios campos. Esta opción no está disponible en operaciones que influyan en varios campos, como los campos calculados.

Para copiar y pegar un cambio en un paso al mismo paso o a otro, haga lo siguiente:

1. En el panel Cambios, seleccione el campo que desea copiar.
2. Haga clic con el botón derecho o Ctrl + clic (MacOS) en el elemento de cambio y, a continuación, seleccione Copiar en el menú.
    
    ![El menú de clic derecho en el panel Cambios con la opción Copiar resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_copy_changes1.png)
3. En el panel Cambios, donde desea pegar el cambio, haga clic con el botón derecho del ratón o Ctrl + clic (MacOS) y seleccione Pegar. Seleccione el cambio y haga clic en Editar para realizar los ajustes necesarios.
    
    ![El panel Cambios que muestra la opción Pegar.](/tableau/current/es-es/prep/es-es/Img/prep_paste_change1.png)

Para arrastrar y soltar un cambio a otros campos en el paso, haga lo siguiente:

1. En el panel Cambios, seleccione el campo que desea copiar.
2. Arrastre el cambio sobre el campo en el que desea aplicarlo y suéltelo. Repita esta acción según sea necesario.
    
    ![Una pantalla que muestra que se puede arrastrar y soltar un gráfico de barras.](/tableau/current/es-es/prep/es-es/Img/prep_paste_change_drag.png)

## Copiar campos

A partir de la versión 2019.2.3 de Tableau Prep Builder y en la web, si quiere experimentar con las operaciones de limpieza en un campo, pero no desea cambiar los datos originales, puede copiar los campos.

1. En el panel Perfil, en el panel Resultados, en la cuadrícula de datos o en la vista de lista, seleccione el campo que desea copiar.
2. En el menú Más opciones seleccione Duplicar campo.
    
    ![La opción de menú Campo duplicado en el menú Más opciones en una tarjeta de perfil en el flujo.](/tableau/current/es-es/prep/es-es/Img/prep_duplicate_field.png)

Se creará un nuevo campo con el mismo nombre y un modificador. Por ejemplo, "Ship Date -1".

![Los resultados de la opción Campo duplicado muestran el nuevo campo "Fecha de envío -1" creado.](/tableau/current/es-es/prep/es-es/Img/prep_duplicate_field2.png)

## Crear pasos reutilizables

_Compatible con la versión 2019.3.2 y posteriores de Tableau Prep Builder._

**Nota:** los pasos de flujo reutilizables no se pueden crear en la web, pero puede utilizarlos en los flujos web. Los pasos reutilizables que incluyen pasos de entrada basados en archivos aún no se admiten en la web.

Si suele realizar las mismas acciones una y otra vez con los datos y desea aplicar estos mismos pasos en otros flujos, en Tableau Prep Builder 2019.3.2 y versiones posteriores, puede seleccionar uno o varios pasos o grupos de flujo y sus acciones asociadas o todo el flujo y guardarlo localmente en un archivo de su equipo. También puede publicarlo en Tableau Server o Tableau Cloud para compartirlo con otros usuarios.

Cuando los pasos de flujo se publican en su servidor, se agrega automáticamente una categoría Pasos guardados para que pueda buscarlos y encontrarlos fácilmente cuando los agregue a sus flujos.

A partir de la versión 2022.1.1, puede crear pasos reutilizables que incluyan parámetros. Cuando se guardan los pasos, el parámetro se convierte en un valor estático con el valor actual del parámetro. Para obtener más información sobre el uso de parámetros en flujos, consulte [Crear y usar parámetros en flujos](https://help.tableau.com/current/prep/es-es/prep_parameters.htm).

### Crear pasos reutilizables

1. Seleccione uno o más pasos.
2. Haga clic con el botón derecho o Ctrl + Clic (MacOs) en un paso seleccionado y elija Guardar pasos como flujo.
    
    ![Un diagrama de flujo que muestra la capacidad de guardar pasos como un flujo o publicarlos en un servidor.](/tableau/current/es-es/prep/es-es/Img/prep_saved_steps_menu.png)
3. Seleccione Guardar en archivo para guardar el flujo localmente o Publicar en servidor para publicar el flujo en Tableau Server o Tableau Cloud.
4. Si publica el flujo en Tableau Server o Tableau Cloud, inicie sesión en su servidor, complete los campos del cuadro de diálogo Publicar flujo y, a continuación, haga clic en Publicar.
    
    ![El cuadro de diálogo Publicar flujo en Tableau Server.](/tableau/current/es-es/prep/es-es/Img/prep_saved_steps_publish.png)

### Insertar pasos reutilizables en un flujo

1. Abra un flujo.
2. En el panel Flujo, siga una de estas opciones:
    
    - Sitúe el cursor sobre un paso o línea de flujo hasta que aparezca el icono ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png), haga clic en él y seleccione Insertar flujo.
    - En el área blanca del lienzo, haga clic con el botón derecho o Ctrl+clic (MacOS) y haga clic en Insertar flujo o haga clic en Editar > Insertar flujo en el menú superior.<table style="width: 100%;"><colgroup><col style="width: 393px;"><col></colgroup><tbody><tr><th>Menú Paso de flujo</th><th>Menú lienzo</th></tr><tr><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_flow_menu.png" alt="El menú Más en el lienzo de flujo."></td><td><p><img src="https://help.tableau.com/current/prep/es-es/Img/prep_saved_steps_add.png" alt="Un flujo para el procesamiento de pedidos que muestra el menú Insertar flujo."></p></td></tr></tbody></table>
3. En el cuadro de diálogo Añadir flujo, seleccione uno de los flujos guardados en el archivo local o en el servidor y, a continuación, haga clic en Añadir. La lista de flujos se filtra automáticamente para mostrar los flujos categorizados con Pasos guardados. Para insertar flujos adicionales, cambie el Tipo de flujo a Todos los flujos.
    
    A partir de la versión 2019.4.2 de Tableau Prep Builder y en la web, puede hacer clic en Ver flujo para abrir y ver el flujo publicado en el servidor actual.
    
    ![El cuadro de diálogo Agregar flujo.](/tableau/current/es-es/prep/es-es/Img/prep_saved_steps_insert.png)
4. El flujo se añadirá al panel de flujos. Si añade un flujo al final de un paso de flujo, se añadirá automáticamente al final del paso. Si inserta pasos de flujo entre pasos de flujo, colóquelos en el orden que desee en el flujo y corrija los posibles errores.
    
    ![Un flujo que contiene algunos indicadores de error.](/tableau/current/es-es/prep/es-es/Img/prep_saved_steps_add2.png)