---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 823b57f1c3754704e6dd432466ea15377d59c7c1db968d44515c4e9c88eab5a7
title: Acceso al contenido de Tableau en Microsoft 365
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/es-es/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa28e95f96d9ab3096ed246235adec7610f42990ec5e6a3d0989d6e1154fcba4
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Acceso al contenido de Tableau en Microsoft 365

La aplicación Tableau para Microsoft 365 está disponible en Teams, Word y PowerPoint.Con la aplicación de Teams, puede interactuar con vistas (visualizaciones) y métricas y compartirlas en mensajes, canales y reuniones.Con los complementos de Word y PowerPoint, puede agregar instantáneas de imagen de vistas y métricas a sus documentos y diapositivas y actualizar esas instantáneas para mantenerlas actualizadas.Con el complemento de Excel, puede exportar datos de vistas de Tableau y fuentes de datos publicadas a una hoja de trabajo, actualizarla bajo demanda y volver a publicar datos de Excel en Tableau Cloud.

Para que la aplicación de Tableau esté disponible en Microsoft 365, el administrador debe implementarla y conectarla al sitio de Tableau.Para obtener información sobre cómo instalar la aplicación de Tableau como administrador, consulte [Configurar la aplicación de Tableau para Microsoft 365](https://help.tableau.com/current/online/es-es/teams_set_up.htm).

Nota: Si ha establecido el idioma en Tableau o Microsoft 365 en un idioma admitido por Tableau distinto del inglés (EE. UU.), es posible que vea texto en inglés que no está traducido.

## Usar la aplicación Teams

Si su administrador no preinstaló la aplicación por usted, pero la ha implementado en su organización, puede instalar la aplicación usted mismo.Para saber cómo, consulte [Añadir una aplicación a Microsoft Teams](https://support.microsoft.com/en-us/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77) en la documentación de Microsoft Teams.

La aplicación de Teams tiene tres pestañas: Tableau, Pulse y Configuración.En la pestaña Tableau se muestran las vistas que ha añadido como favoritas.La pestaña Pulse muestra las métricas que sigue y un resumen de la información sobre esas métricas.Tenga en cuenta que la pestaña Pulse solo aparece para los sitios de Tableau Cloud.La pestaña Configuración le permite establecer el sitio que Microsoft Teams comprueba cuando busca contenido y, si es administrador de Tableau, agregar y quitar configuraciones del sitio.

Si no tiene ninguna vista favorita o métricas seguidas, no verá ningún contenido en la aplicación.Inicie sesión directamente en su sitio de Tableau para añadir vistas como favoritas y seguir las métricas.Para obtener más información, consulte [Marcar favoritos](https://help.tableau.com/current/pro/desktop/es-es/favorites.htm) y [Seguir métricas](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#follow-metrics).Aunque es posible agregar otros tipos de contenido como favoritos, ninguno de sus contenidos favoritos, aparte de las vistas, aparece en la aplicación de Tableau.Si desea ver todas las vistas de un libro de trabajo, añada cada una de las vistas a sus favoritos.

### Explorar el contenido en Teams

En la pestaña Tableau o Pulse, haga clic en la tarjeta para obtener una vista o métrica para abrir la versión interactiva completa.La vista interactiva o métrica le permite ver más detalles sobre los datos y filtrarlos en función de diferentes dimensiones o rangos de tiempo.

#### Buscar contenido

Si conoce el nombre de una vista o métrica, puede buscarlo en la aplicación de Tableau.También puede escribir la URL de una vista en la barra de búsqueda para acceder a contenido específico o vistas personalizadas.

1. En la pestaña de Tableau o Pulse, seleccione el icono de búsqueda.
    
    ![Punto de entrada de búsqueda de aplicaciones de Tableau](/tableau/current/es-es/online/es-es/Img/teams_app_search.png)
2. Escriba el nombre de la vista o métrica.
3. Seleccione el botón Abrir junto al nombre de la vista o métrica para ir a la versión interactiva.

#### Seguir una métrica

Cada métrica representa un conjunto único de filtros.Cuando filtre una métrica existente, crea una nueva métrica, si aún no existe una métrica con esos filtros.Siga la nueva métrica para verla en la pestaña Pulse y en el resumen de información.

1. En una métrica, seleccione el icono Seguir (suscribirse a esta métrica).
    
    ![Icono Seguir en una métrica](/tableau/current/es-es/online/es-es/Img/teams_app_follow.png)
    
    Puede dejar de seguir la métrica seleccionando el botón nuevamente.

#### Compartir contenido

1. En una vista o métrica, seleccione el icono Compartir.
    
    ![Icono Compartir](/tableau/current/es-es/online/es-es/Img/teams_app_share.png)
2. Selecciona la persona, el chat grupal o el canal con el que compartir.
3. Seleccione Compartir.

#### Cambiar sitios

1. En la pestaña Tableau o Pulse, seleccione el nombre del sitio en el menú de rutas de navegación.Si hay más de un sitio conectado a la aplicación de Tableau, verá una lista de sitios.
    
    ![Opciones de cambio de sitio](/tableau/current/es-es/online/es-es/Img/teams_app_switch_site.png)
2. Seleccione el sitio al que quiere cambiar.

### Agregar contenido de Tableau a canales y reuniones

#### Anclar contenido en una pestaña de canal

1. En el canal donde desea anclar el contenido de Tableau, seleccione el icono + para agregar una pestaña.
    
    ![Opciones de la pestaña Agregar un canal](/tableau/current/es-es/online/es-es/Img/teams_app_channel_tab.png)
2. En la lista de aplicaciones, seleccione la aplicación de Tableau.
3. Seleccione el contenido que desea anclar.Para anclar una vista personalizada, seleccione el botón de búsqueda y escriba la URL de la vista.Puede anclar una vista y hasta cinco métricas por pestaña.Para anclar más contenido de Tableau, agregue una segunda pestaña.
    
    ![Vistas y métricas de Tableau para anclar](/tableau/current/es-es/online/es-es/Img/teams_app_pin_content.png)
4. Seleccione Guardar.
5. Opcionalmente, para cambiar el nombre de la pestaña, seleccione el menú desplegable en la pestaña y luego seleccione Cambiar nombre.
    
    ![Opción de cambio de nombre para la pestaña Tableau](/tableau/current/es-es/online/es-es/Img/teams_app_rename_tab.png)

#### Agregar contenido de Tableau a una reunión

Primero debe crear una reunión y, a continuación, agregar contenido de Tableau.No puede agregar aplicaciones de terceros durante la creación de una reunión.

1. En la aplicación Calendario, busque la reunión a la que desea agregar contenido de Tableau y luego seleccione Editar.
2. Seleccione Más opciones.
3. Desde la barra de herramientas, seleccione Aplicaciones.
4. En la lista de aplicaciones, seleccione la aplicación de Tableau.
5. Seleccione el contenido que desea anclar.
6. Seleccione Guardar.
7. Guarde los cambios en la reunión.
8. Después de iniciar la reunión, seleccione la pestaña Tableau.Esto abre el contenido de Tableau en un panel lateral, que solo usted puede ver.
9. En el panel lateral, seleccione el botón Compartir en el escenario.Esto hace que el contenido sea visible para los demás participantes de la reunión.Tenga en cuenta que el contenido que comparte se muestra a los demás tal y como usted lo ve, de forma similar a cómo funciona el uso compartido de pantalla.Si hay seguridad a nivel de fila en los datos, todos en la reunión verán su vista de los datos.

### Compartir contenido de Tableau en mensajes

Si conoce la URL de una vista o métrica, puede compartir rápidamente ese contenido pegando la URL en un mensaje.La extensión de mensaje de Tableau convierte el enlace en una tarjeta que muestra el título del contenido y una miniatura, con un botón para abrir la vista interactiva completa o la métrica.Si no conoce la URL del contenido que desea enviar, puede buscar contenido para compartir.

1. En un mensaje, seleccione el icono + (Acciones y aplicaciones).
2. Seleccione la aplicación de Tableau.
3. Busque en su sitio de Tableau la vista o métrica que desea compartir.
4. Seleccione la vista o la métrica.Se tarda un momento en generar la tarjeta para este contenido.
    
    ![Tarjeta Métrica en un mensaje de Teams](/tableau/current/es-es/online/es-es/Img/teams_app_metric.png)
5. Envíe el mensaje.

### Recibir resúmenes y alertas de Tableau Pulse

Si sigue métricas en Tableau Pulse, recibirá resúmenes sobre esas métricas junto con cualquier alerta para esas métricas.Estos resúmenes y alertas se envían en mensajes de chat desde la aplicación Tableau, y estos mensajes también aparecen en la pestaña Actividad de la aplicación Tableau.

Los resúmenes de Tableau Pulse se configuran en el sitio de Tableau Cloud, no en la aplicación de Teams.La configuración de su sitio de Tableau se transfiere a todos los canales en los que recibe resúmenes.

- Para ordenar las métricas en un resumen, consulte [Personalizar la página de inicio y los resúmenes](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#Grouping).
- Para ajustar la frecuencia del resumen, mostrar solo las métricas favoritas en un resumen o desactivar el resumen, consulte [Administrar su resumen de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#manage-digest).
- Para desactivar las alertas para métricas específicas, consulte [Desactivar alertas de una métrica](https://help.tableau.com/current/online/es-es/pulse_alerts.htm#turn-off).

El resumen contiene hasta 10 de las métricas que sigue.Si sigue más de 10 métricas, vaya a la pestaña Pulse en la aplicación Tableau para ver todas sus métricas.

## Usar los complementos de Word y PowerPoint

El complemento de Tableau aparece en la pestaña Inicio en Microsoft Word y PowerPoint.Para obtener información sobre cómo obtener acceso a un complemento, consulte [Empezar a usar el complemento de Office](https://support.microsoft.com/es-es/office/start-using-your-office-add-in-82e665c4-6700-4b56-a3f3-ef5441996862) en la documentación de Microsoft.Tenga en cuenta que para que la aplicación de Tableau esté disponible, su administrador de Microsoft 365 primero debe implementarla y conectarla a un sitio de Tableau.

### Añadir una visualización o métrica a documentos y diapositivas

Con el complemento de Tableau, puede agregar una instantánea de imagen de una visualización o métrica a sus documentos y diapositivas.Tenga en cuenta que las métricas de Tableau Pulse están disponibles únicamente para Tableau Cloud.

Estas imágenes muestran la hora en que se agregaron y el usuario que las agregó, y los vínculos de imagen al contenido en Tableau Cloud o Tableau Server.La imagen es la misma para todos los usuarios, por lo que si hay seguridad a nivel de fila aplicada a los datos, la imagen muestra la vista de los datos específicos del usuario que agregó la imagen.Si otros usuarios abren el enlace de imagen en Tableau Cloud o Tableau Server, esos usuarios verán la vista interactiva o la métrica con sus credenciales aplicadas.

1. En la pestaña Inicio, seleccione el complemento de Tableau.
2. Seleccione Insertar imagen de visualización o Insertar imagen de Pulse.
    
    ![Opciones para insertar visualizaciones o métricas para el complemento de Microsoft 365](/tableau/current/es-es/online/es-es/Img/microsoft_365_add_in.png)
3. Busque el nombre de la vista o métrica que desea agregar, o seleccione entre sus vistas favoritas o las métricas que sigue.
4. En la vista previa de la vista o métrica, seleccione Insertar imagen.

Si tiene la URL del sitio de Tableau del contenido que desea agregar, puede elegir Insertar contenido desde URL.

#### Utilizar una vista personalizada para mostrar los datos filtrados

Para agregar una vista filtrada de los datos, inserte una vista personalizada.

1. Abra la vista en Tableau Server o Tableau Cloud.
2. Filtre la vista para mostrar los datos que desea incluir en la instantánea y, a continuación, cree una vista personalizada.Para obtener más información, consulte [Uso de vista personalizada](https://help.tableau.com/current/server/es-es/customview.htm).
3. Abra el complemento de Tableau en Word o PowerPoint.
4. Seleccione Insertar contenido desde URL y, a continuación, pegue la URL para la vista personalizada.

### Actualizar una visualización o métrica

La imagen es una instantánea tomada en el momento en que la añade.Si la imagen ya no representa los datos más recientes, actualícela.

1. En la pestaña Inicio, seleccione el complemento de Tableau.
2. Seleccione Actualizar datos.El complemento de Tableau identifica todas las imágenes de Tableau del documento o las diapositivas.
3. Seleccione el contenido que desea actualizar y, a continuación, seleccione Actualizar selección.

## Usar el complemento de Excel

El complemento de Tableau para Microsoft Excel le permite mover datos entre Tableau y sus libros de trabajo.Puede extraer datos de vistas de Tableau y de fuentes de datos publicadas en una hoja de trabajo, actualizarlos bajo demanda y volver a publicar datos de Excel en Tableau Cloud.

El complemento aparece en la pestaña Inicio de Microsoft Excel y se abre en un panel de tareas, del mismo modo que los complementos de Word y PowerPoint.

Nota: Tableau Cloud admite la importación de datos en Excel y la publicación de datos de Excel.La publicación en Tableau Cloud desde Excel no se admite en Tableau Server.

Para comenzar, seleccione el complemento de Tableau en la pestaña Inicio, elija su sitio de Tableau y luego elija si desea importar datos de Tableau o exportar sus datos de Excel a Tableau Cloud.

### Importar datos de Tableau

1. Abra Excel y seleccione el complemento de Tableau en la pestaña Inicio para abrir el panel de tareas.
2. Seleccione su sitio de Tableau.
3. Seleccione un tipo de fuente de datos.

Hay dos rutas de importación:

**Las importaciones de fuentes de datos publicadas** ofrecen un generador de consultas completo con selección de campos y controles de agregación

**Las importaciones de vistas de Tableau y URL** muestran los datos tal cual sin filtros adicionales.

#### Desde una hoja de trabajo o vista

1. Busque por nombre o pegue una URL.
2. Previsualice los datos.
3. Elija qué filas quiere importar.

Las importaciones están sujetas a los límites estándar de las hojas de trabajo de Excel.Los datos que superen ese límite se truncan.Para obtener más información sobre los límites de las hojas de trabajo de Excel, consulte [Especificaciones y límites de Excel.](https://support.microsoft.com/es-es/excel/excel-specifications-and-limits)

Las opciones de fila incluyen:

- Ajuste automático a capacidad: llena hasta los límites estándar de la hoja de trabajo de Excel.
- Primeras N filas
- Últimas N filas

**Nota**: Los dashboards solo exponen su primera hoja para la importación.Para importar una hoja de trabajo específica, vaya directamente a esa hoja de trabajo en su lugar.

#### Desde una URL

1. Pegue la URL y seleccione Buscar.
2. Obtenga una vista previa de los datos y, a continuación, seleccione Importar datos desde Tableau.
3. Seleccione Aceptar para confirmar.

#### Desde una fuente de datos publicada

1. Confirme que la fuente está etiquetada como `Excel`.Solo aparecen las fuentes etiquetadas.
2. Elija la fuente y seleccione Crear nueva consulta.
3. Elija campos con el selector de campos (Seleccionar todo o Seleccionar ninguno).
4. Opcionalmente, seleccione Desagregar datos para obtener el nivel de detalle de fila.Esto puede llevar un tiempo o provocar un tiempo de espera y, una vez aplicada la agregación, la desagregación ya no está disponible.
5. Ajuste los tipos de campo y la agregación según sea necesario.
6. Seleccione Configurar importación.
7. Obtenga una vista previa y, a continuación, seleccione Importar datos de Tableau.

Los conjuntos de campos grandes pueden generar una advertencia de truncamiento.Si esto sucede, cree una fuente de datos publicada más pequeña que contenga solo los campos que necesita.

#### Administrar importaciones grandes

Dado que los límites estándar de Excel se aplican de forma general, filtre sus campos en Tableau, recorte campos o use la agregación en lugar del detalle a nivel de fila para mantenerse dentro de los límites.

Las medidas reciben agregaciones predeterminadas en función de sus selecciones en el selector de campos, a menos que elija primero la desagregación.

Los conjuntos de datos grandes se actualizan en segmentos incrementales en lugar de mediante una única solicitud grande, lo que evita que se agote el tiempo de espera; el progreso es visible en el panel de tareas.Si una consulta tarda más de 30 segundos en ejecutarse, aparece una notificación y el proceso continúa en segundo plano.

### Actualizar datos

- Seleccione Actualizar datos en el menú del complemento.
- Seleccione los elementos que desee actualizar.
- Seleccione un destino para los datos actualizados.Puede elegir Actualizar en una nueva hoja o Actualizar en la hoja actual, lo que sobrescribe sus datos.
- Seleccione Actualizar datos.

El resultado de cada actualización (usuario, marca de tiempo y estado) se muestra en el panel de tareas del complemento.

### Exportar datos de Excel a Tableau Cloud

La exportación de datos de Excel a Tableau Cloud depende de la API de Explorar en Tableau para precargar una sesión de creación web con los datos de su hoja de trabajo.

1. Abra el complemento en Excel.
2. Elija su sitio de Tableau Cloud.
3. Seleccione Exportar datos
4. Seleccione las hojas que desea exportar y, a continuación, seleccione Exportar a Tableau Cloud.
5. Para completar el proceso de exportación, revise los datos en Tableau Cloud seleccionando Ver datos en Tableau Cloud.
6. En Tableau Cloud, seleccione Publicar para guardar su nuevo libro de trabajo.

**Nota**: Las tablas dinámicas, las celdas fusionadas y las imágenes de Excel no son compatibles con Tableau Cloud.El contenido incompatible aparece atenuado y bloquea la exportación hasta que lo elimine.

#### Consideraciones al compartir

Compartir un libro de trabajo que incluye contenido de Tableau insertado no transfiere los permisos de Tableau.Cada usuario que desee actualizar imágenes de Tableau o volver a importar datos debe tener los permisos adecuados en la fuente de datos o vista relevante.Los permisos de datos subyacentes de Tableau siempre se aplican, independientemente de si el libro de trabajo se ha compartido o no.