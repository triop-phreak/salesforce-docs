---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2098feb857feb08612f7f550ec771a6a5b313d3e8de5a6297e4b8afac7d6ac58
title: Crear disposiciones de dashboard para distintos tipos de dispositivo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/dashboards_dsd_create.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/dashboards_dsd_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c771b945a85031d4cd439f8cb7c3e64833efd0710d0efe4c1c86f8db2a722f52
description: Create device-specific dashboard layouts optimized for phone, tablet, and desktop screens.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Crear disposiciones de dashboard para distintos tipos de dispositivo

Los dashboards pueden incluir disposiciones para distintos tipos de dispositivos, que abarcan una amplia gama de tamaños de pantalla. Si publica estas disposiciones en Tableau Server o Tableau Cloud, los usuarios que vean su dashboard disfrutarán de un diseño optimizado para su teléfono, Tablet o escritorio. Como autor, solo tendrá que crear un único dashboard y proporcionar una sola URL.

![Dos pantallas de smartphones que muestran gráficos de métricas comerciales.](/tableau/current/es-es/pro/desktop/es-es/Img/mobile_dsds.png)

**Consejo:** Además de optimizar las disposiciones para dispositivos móviles, puede [Optimizar el rendimiento de los libros de trabajo](https://help.tableau.com/current/pro/desktop/es-es/performance_tips.htm) para satisfacer mejor las necesidades de los usuarios móviles, que a menudo tienen un ancho de banda limitado y que tienen prisa.

## Relación del dashboard predeterminado con las disposiciones de dispositivos

Las disposiciones de dispositivos aparecen en la pestaña Dashboard, en Predeterminado. Inicialmente, todas las disposiciones de dispositivos contienen todos los elementos del dashboard predeterminado, y su tamaño y disposición derivan también de él.

Imagine que el dashboard predeterminado es el principal y las disposiciones del dispositivo (equipo de escritorio, tableta y teléfono) son los secundarios. Cualquier vista, acción, leyenda o parámetro que desee añadir a una disposición de dispositivo debe existir antes en el dashboard predeterminado.

### Disposiciones de teléfono y dashboard predeterminado

Para ahorrar tiempo con una única opción de disposición del teléfono que refleje automáticamente los cambios en el dashboard predeterminado, haga clic en el icono de candado abierto ![Icono de desbloqueo del dashboard, representado por un símbolo de candado gris desbloqueado.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd_manual_phone_lock.png), o seleccione Generar disposición automáticamente en el menú emergente.

![Icono de desbloqueo del dashboard y menú contextual expandidos, con la opción Generar diseño automáticamente seleccionada.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd_automatic_phone_new.png)

Si opta por hacer clic en el icono ![Icono de bloqueo del dashboard, representado por un símbolo de candado gris bloqueado.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd_automatic_phone_lock.png) de candado cerrado Editar disposición en el menú, la disposición de teléfono será completamente independiente, por lo que deberá añadir y organizar manualmente los elementos para reflejar los cambios en el dashboard predeterminado.

![Dashboard con el icono de candado seleccionado para Teléfono y la opción Editar diseño seleccionada en el menú desplegable.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd_manual_phone.png)

### Disposiciones de escritorio y tableta, y el dashboard predeterminado

A diferencia de las disposiciones de teléfono, debe añadir manualmente las disposiciones de escritorio y tableta a un dashboard. Las disposiciones de escritorio y tableta siempre son totalmente independientes del dashboard predeterminado, por lo que cada disposición de dispositivo puede contener una organización única de objetos.

![Un dashboard con configuraciones para el diseño y tamaño de la tableta.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd8.png)

## Añadir automáticamente disposiciones de teléfono

Hay dos opciones para añadir automáticamente disposiciones de teléfono:

- Para crear disposiciones de teléfono cada vez que abra dashboards antiguos que carezcan de ellas, seleccione Dashboard > Añadir disposiciones de teléfono a dashboards existentes
- Para crear disposiciones de teléfono cuando cree un dashboard nuevo, seleccione Dashboard > Añadir disposiciones de teléfono a nuevos dashboards. (Esta opción está habilitada de forma predeterminada).

## Obtener una vista previa y añadir disposiciones de dispositivos manualmente

1. Abra un dashboard.
2. En la pestaña Dashboard de la izquierda, haga clic en Vista previa de dispositivo.
    
    ![Dashboard de Tableau con la opción de vista previa del dispositivo resaltada.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd2.png)
    
    En el modo de vista previa de dispositivo, se muestran estas opciones encima del dashboard:
    
    ![Barra de herramientas de vista previa del dispositivo con opciones para alternar el tipo y modelo del dispositivo.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd14.png)
3. Tómese un momento haciendo clic en los tipos de dispositivos y modelos y explore los diferentes tamaños de pantalla. A continuación, configure estas opciones:
    
    - Para ver cómo aparecerá el dashboard en el modo horizontal frente al modo vertical, haga clic en ![Icono de girar pantalla.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd6.png). Normalmente, el modo horizontal es perfecto para tablets y el modo vertical es mejor para teléfonos.
    - Seleccione Aplicación Tableau Mobile para ver la apariencia del dashboard con la aplicación en lugar del navegador. Esta opción está disponible para dispositivos iOS o Android y reduce ligeramente el tamaño del dashboard, con lo que deja espacio para los controles de la aplicación.
4. Elija un tipo de dispositivo como, por ejemplo, Tablet.
    
    ![Opción de dashboard de Tableau para vista previa del dispositivo con tableta resaltada.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd5.png)
5. En la esquina superior derecha, haga clic en el botón Añadir disposición para el tipo de dispositivo que ha seleccionado (por ejemplo, Añadir disposición de tableta).
    
    ![Opción del dashboard de Tableau para agregar diseño de Tableau.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd7.png)
6. Añada una disposición adicional seleccionando un tipo de dispositivo nuevo y haciendo clic en Añadir disposición.
    
    ![Vista previa del dispositivo con el tipo de dispositivo Teléfono seleccionado.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd15.png)
    
    La creación de una disposición para cada dispositivo le proporciona mayor control sobre la experiencia de los usuarios, ya que verán el dashboard desde diferentes dispositivos. Después de publicar un dashboard con las tres disposiciones, los usuarios no verán la disposición del dashboard predeterminada; en su lugar, verán en todo momento la disposición correspondiente específica del dispositivo.
    
    ![Opción de dashboard de Tableau para vista previa del dispositivo con el escritorio resaltado.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd20.png)

**Nota:** Si hace cambios en una vista, compruebe las disposiciones de los dispositivos relacionados para asegurarse de que se visualice de la forma adecuada.

## Personalizar una disposición de dispositivo

Después de añadir una disposición de dispositivo al dashboard, puede empezar a reorganizar los objetos para crear el aspecto deseado.

1. Para las disposiciones de escritorio y tableta, haga clic en Personalizar:
    
    ![Dashboard con la opción Diseño personalizado para tableta seleccionada.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd_manual_desktop_or_tablet.png)
    
    Para disposiciones de teléfono, haga clic en el icono de bloqueo ![Icono de bloqueo del dashboard, representado por un símbolo de candado gris bloqueado.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd_automatic_phone_lock.png) o seleccione Editar disposición en el menú emergente:
    
    ![Dashboard con el icono de candado seleccionado para Teléfono y la opción Editar diseño seleccionada en el menú desplegable.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd_manual_phone.png)
2. Todo lo que puede añadir a la disposición aparece a la izquierda, en Disposición. Si un elemento tiene una marca de verificación azul, significa que forma parte de la disposición del dispositivo en la que está trabajando.
    
    ![Panel de diseño de tableta personalizado con gráfico de barras resaltado.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd12.png)
3. Si elimina un elemento, solo se eliminará de esa disposición de dispositivo. Seguirá existiendo en el dashboard predeterminado y se podrá volver a agregar a la disposición de dispositivo.
    
    ![Un gráfico de líneas en un dashboard con la opción de eliminar la vista desde una tableta.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd9.png)
4. Haga clic en las opciones de modelo de dispositivo para ver cómo aparecerá el dispositivo en los diferentes modelos.
    
    ![Menú del modelo del dispositivo con la opción iPad (1024x768) seleccionada.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd11.png)
    
    En última instancia, el tamaño del navegador web es el que carga el dashboard que determina qué disposición aparece en el dispositivo. Para obtener más información, consulte [Confirmar qué disposición mostrará un dispositivo](#Confirm).
5. A la izquierda, explore las opciones que hay en Tamaño.
    
    ![Opciones de configuración del tamaño de la tableta con ajuste a todo seleccionado.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd13.png)
    
    **Predeterminado**: el alto y el ancho de la disposición del dispositivo reproducen lo que el dashboard predeterminado esté utilizando. Por ejemplo, si está creando una disposición de tableta y el dashboard predeterminado está configurado para un tamaño fijo de navegador de equipo de escritorio (1000 x 800), al establecer Tamaño en Predeterminado para el dispositivo de la tablet, se utilizará también 1000 x 800.
    
    **Ajustarse a todo**: todos los elementos cambian de tamaño automáticamente para ajustarse al tamaño del marco del dispositivo. El tamaño del marco del dispositivo se determina por la configuración de tipo de dispositivo, modelo y orientación (vertical u horizontal).
    
    **Ajustar ancho** (recomendado para teléfonos): los elementos cambian de tamaño automáticamente para ajustarse al ancho del dispositivo, pero el alto es fijo. Esta es una buena opción para las disposiciones de teléfonos y el desplazamiento vertical.

## Optimizar para teléfonos

Las pantallas pequeñas de los teléfonos móviles se benefician de la optimización. Pruebe estas técnicas.

### Optimizar disposiciones de teléfono manualmente

Si ha elegido editar la disposición de teléfono usted mismo, puede optimizar rápidamente la ubicación de los filtros, quitar espacios en blanco, etc. En la pestaña Dashboard, haga clic en el menú emergente situado a la derecha de Teléfono y seleccione Optimizar disposición.

![Dashboard con el ícono de desbloqueo seleccionado para Teléfono y la opción Optimizar diseño seleccionada en el menú desplegable.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd_optimize_phone.png)

Tenga en cuenta que este comando solo reorganiza los elementos que se encuentran actualmente en la disposición de teléfono. Si desea actualizar continuamente la disposición de teléfono para reflejar todos los cambios en el dashboard predeterminado, seleccione Generar disposición automáticamente.

### Añadir enlaces que activen mensajes instantáneos y llamadas telefónicas

Para que los usuarios de teléfonos se pongan en contacto rápidamente con personas clave acerca del contenido de un dashboard, añada [acciones de URL](https://help.tableau.com/current/pro/desktop/es-es/actions_url.htm) a objetos que envíen mensajes SMS y realicen llamadas telefónicas automáticamente. Utilice el formato de enlace `sms:_phone-number_` o `tel:phone-number`. Asegúrese de incluir el país y los códigos de área si fuese necesario.

### Crear versiones de vistas específicas del dispositivo

Cree duplicados de determinadas vistas en el dashboard predeterminado: una optimizada para verla en un equipo de escritorio y otra optimizada para verla en los teléfonos.

1. Vaya a la hoja de trabajo de una vista, haga clic en su pestaña y seleccione Duplicar hoja.
    
    ![Menú contextual con la opción Duplicar hoja seleccionada.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd16.png)
2. Personalice la vista para verla en un dispositivo móvil.
    
    En los mapas, por ejemplo, puede que quiera ampliar de manera predeterminada una región concreta o desactivar del desplazamiento lateral, el uso del zoom y otras funcionalidades. Consulte [Personalizar cómo las personas interactúan con su mapa](https://help.tableau.com/current/pro/desktop/es-es/maps_customize_interaction.htm).
    
    ![Ventana Opciones de mapa con opciones para configurar unidades de mapa, permitir desplazamientos panorámicos y zoom, mostrar la búsqueda en el mapa y mostrar la barra de herramientas de visualización.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd17.png)
3. Ahora, añada la nueva vista al dashboard predeterminado para que esté disponible para las disposiciones del dispositivo que está creando.

### Acortar títulos

Los títulos cortos funcionan mejor para la visualización con móviles. Para editar un título, haga doble clic en él.

### Optimizar el espacio en blanco

El espacio en blanco es otro elemento visual que ha de tener en cuenta. Como el espacio en pantalla de un teléfono es limitado y quiere aprovecharlo al máximo, es posible que también desee ofrecer a sus usuarios espacios seguros adicionales para tocar o iniciar el desplazamiento, de forma que no seleccionen filtros u otros elementos sin querer.

Para añadir un espacio en blanco, use relleno u objetos en blanco. Para obtener más información, consulte [Cambiar el tamaño y la disposición del dashboard](https://help.tableau.com/current/pro/desktop/es-es/dashboards_organize_floatingandtiled.htm).

## Publicar el dashboard

1. Haga clic en Servidor > Publicar libro de trabajo. Si aún no ha iniciado sesión, se le pedirán sus credenciales.
2. En el cuadro de diálogo Publicar libro de trabajo en Tableau Server, debe asegurarse de que la casilla de verificación Mostrar hojas como pestañas no esté marcada.
    
    ![Cuadro de diálogo Más opciones con opciones para mostrar hojas como pestañas, mostrar selecciones e incluir archivos externos.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd21.png)
    
    Cuando esta casilla de verificación está marcada para dashboards de dispositivos específicos, los requisitos de tamaño de las pestañas interfieren en la habilidad del servidor para detectar correctamente el tamaño del navegador web y cargar la disposición correcta.
3. Haga clic en Publicar.

## Probar el dashboard

Una vez que haya publicado el dashboard en Tableau Server o Tableau Cloud, pruébelo visualizándolo con diferentes tamaños de navegador.

1. Abra el dashboard en Tableau Server o Tableau Cloud.
2. En la esquina superior derecha de la página, haga clic en Compartir y copie el contenido del cuadro de texto Vínculo.
    
    ![Opciones para editar, compartir e insertar una vista del dashboard.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_dsd22.png)
3. Pegue la cadena en una URL del navegador web. La cadena podría incluir lo siguiente: `embed=y`
4. Con la cadena del código de incrustación como URL del navegador, pruebe las diferentes disposiciones cambiando el tamaño de la ventana del navegador web y actualizándola.

## Confirmar qué disposición mostrará un dispositivo

La disposición del dashboard que muestra un dispositivo se basa en la dimensión más pequeña (altura o ancho) del Iframe en que aparece la vista de Tableau. Esta altura o anchura es el tamaño de píxel CSS del iFrame, no la resolución de pantalla del dispositivo, que puede ser mayor que el tamaño de píxel. Es posible que a veces aparezcan disposiciones de escritorio, tableta o teléfono en otros tipos de dispositivos. Por ejemplo, es posible que aparezca una disposición de tableta en un equipo de escritorio si la ventana del navegador o visualización es pequeña.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Si la menor dimensión del iFrame es...</th><th style="text-align: left;">Esta disposición de dispositivo aparece en...</th></tr><tr><td>500 píxeles o menos</td><td>Teléfono</td></tr><tr><td>Entre 501 y 800&nbsp;píxeles</td><td>Tablet</td></tr><tr><td>Más de 800&nbsp;píxeles</td><td>Equipo de escritorio</td></tr></tbody></table>

Si los usuarios de Tableau Cloud y Tableau Server consideran que una disposición de teléfono o tableta les limita demasiado, pueden usar el botón de configuración de pantalla de la barra de herramientas para ver la disposición de escritorio. Este botón le permite cambiar entre los diseños de escritorio y móvil. La ubicación de los botones varía según el dispositivo en el que esté viendo el dashboard.

![Opciones de pantalla](/tableau/current/es-es/pro/desktop/es-es/Img/desktop_mobile_layout2.png)

Configuración de pantalla en un dispositivo de escritorio

![Opciones de pantalla](/tableau/current/es-es/pro/desktop/es-es/Img/desktop_mobile_layout.png)

Configuración de pantalla en una tableta

![Opciones de pantalla](/tableau/current/es-es/pro/desktop/es-es/Img/desktop_mobile_layout3.png)

Configuración de pantalla en un teléfono