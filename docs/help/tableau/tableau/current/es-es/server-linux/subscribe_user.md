---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fa420639d00e848e586ab18999029c534f734a7c75c31869e933d1f80b4f192
title: Crear una suscripción a una vista o libro de trabajo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/subscribe_user.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/subscribe_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8bac783bd3a3319ea51a1d2cee41459bcd95ebc9c655b3735ee71160ed4b612
description: Create a subscription to a view or workbook for yourself or other users on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Crear una suscripción a una vista o libro de trabajo

Las suscripciones le envían un correo electrónico o una instantánea en PDF de una vista o un libro de trabajo a intervalos regulares (sin que sea necesario iniciar sesión en Tableau Server).

**Nota**: Los administradores determinan si las suscripciones están habilitadas en un sitio.

Si Tableau Catalog está activado para un sitio, los administradores también pueden determinar si los correos electrónicos de suscripción incluyen advertencias relevantes de calidad de los datos ascendentes. Tableau Catalog está disponible como parte de Data Management. Para obtener más información, consulte [Acerca de Tableau Catalog](https://help.tableau.com/current/server-linux/es-es/dm_catalog_overview.htm).

## Configurar una suscripción para usted o para otros

Cuando abre una vista en Tableau Server, si ve un icono de suscripción (![Icono de suscripción.](/tableau/current/es-es/server-linux/es-es/Img/subscribe_icon.png)) en la barra de herramientas, puede suscribirse a esa vista o a todo el libro de trabajo. Puede suscribir a otros usuarios que tengan permiso para ver el contenido si posee un libro de trabajo, si es un líder de un proyecto con un rol apropiado en el sitio, o si es administrador.

1. En la sección Explorar de su sitio, seleccione Todos los libros de trabajo o Todas las vistas, o abra el proyecto que contiene la vista a la que quiere suscribirse.
    
    ![Menú de tipo de contenido](/tableau/current/es-es/server-linux/es-es/Img/subscribe_content_1a.png)
2. Puede abrir una vista directamente o después de abrir el libro de trabajo que la contiene. Los filtros que aplique a la vista no se reflejarán en la suscripción. Para suscribir usuarios a una vista filtrada, guarde una vista personalizada con esos filtros y, a continuación, suscriba usuarios a esa vista. Para obtener más información sobre cómo crear vistas personalizadas, consulte [Utilizar vistas personalizadas](https://help.tableau.com/current/server-linux/es-es/customview.htm).
3. En la barra de herramientas de navegación, seleccione Ver > Suscripciones.
    
    ![Ruta de suscripción en la barra de herramientas de Tableau Cloud.](/tableau/current/es-es/server-linux/es-es/Img/subscribe_toolbar.png)
4. Añada los usuarios o grupos de Tableau que quiera que reciban la suscripción. Para recibir una suscripción, los usuarios deben tener los permisos Ver y Descargar imagen/PDF y sus cuentas también deben tener direcciones de correo electrónico.
    
    Si es propietario del libro de trabajo, seleccione Suscribirme.
    
    Notas: 
    
    - Al suscribirse a un grupo, cada usuario se añade individualmente cuando se crea la suscripción. Si luego se añaden más usuarios al grupo, debe volver a suscribir el grupo a fin de que esos usuarios nuevos reciban la suscripción. Del mismo modo, las suscripciones de los usuarios que se eliminen del grupo con posterioridad no se borrarán automáticamente si no se eliminan los permisos que tienen en la vista suscrita.
    - No puede suscribirse a un conjunto de grupos.
5. Elija si los correos electrónicos de la suscripción incluirán la vista actual o todo el libro de trabajo. Si la vista contiene datos solo cuando existe información de alta prioridad, seleccione No enviar si la vista está vacía.
6. Elija el formato de la instantánea: imagen PNG, archivo PDF adjunto o ambos. Tenga en cuenta que las métricas de Pulse se incluyen en las instantáneas de PNG, pero no en los PDF.
    
    - Si los archivos PDF, elija el tamaño y la orientación del papel que desea recibir.
        
        ![Un menú en formato PDF con listas desplegables para el tamaño y la orientación del papel.](/tableau/current/es-es/server-linux/es-es/Img/subscription_paper.png)
7. Para que los correos electrónicos de la suscripción se distingan bien, personalice la línea del asunto y añada un mensaje.
    
    **Nota:** Para actualizar el mensaje de suscripción, debe darse de baja de la suscripción existente y crear una nueva suscripción con un mensaje diferente. Para obtener más información, consulte [Actualizar o anular una suscripción](#Unsubscribe).
8. Cuando el libro de trabajo utiliza una extracción en una conexión publicada, puede elegir la frecuencia:
    
    - Cuando se actualizan los datos: solo se envía cuando se actualizan los datos de la vista o del libro de trabajo ejecutando programas de actualización.
    - En el programa seleccionado: elija un programa para la suscripción.
9. Si la frecuencia no se establece en Cuando se actualizan los datos, elija un programa:
    
    - Elija entre los programas de suscripción establecidos por el administrador.
    - Para sitios con los [programas personalizados habilitados](https://help.tableau.com/current/server-linux/es-es/schedule_enable_custom.htm), haga clic en la flecha desplegable situada a la izquierda de la configuración actual.
        
        ![El horario es cinco días a la semana a las 8:00.](/tableau/current/es-es/server-linux/es-es/Img/subscribe_options_online_sched.png)
        
        Luego, especifique un programa personalizado que envíe correos electrónicos de suscripción cuando lo desee. (El tiempo de entrega en concreto puede variar si la carga del servidor es elevada.)
        
        ![Un programador configurado para repetirse cada hora, de lunes a viernes, de 9:00 a 17:00.](/tableau/current/es-es/server-linux/es-es/Img/self_subscribe_topic.png)
        
        Para cambiar la zona horaria, haga clic en el enlace Zona horaria para ir a la página de configuración de la cuenta.
10. Haga clic en Suscribirse.

Cuando recibe un correo electrónico de suscripción, puede seleccionar la imagen (o el enlace en el cuerpo del mensaje para suscripciones en PDF) para ir a la vista o al libro de trabajo en Tableau Server.

## Actualizar o cancelar una suscripción

Puede cancelar una suscripción existente o realizar cambios en el formato, el programa, el asunto o el modo de vista vacía de una suscripción.

1. Acceda a la configuración de su cuenta de Tableau Server de una de las siguientes formas:
    
    - Haga clic en Administrar mis suscripciones en la parte inferior del correo electrónico de suscripción.
        
        ![Enlace para gestionar la suscripción.](/tableau/current/es-es/server-linux/es-es/Img/subscribe_remove.png)
    - Inicie sesión en Tableau Server. En la parte superior de la página, seleccione su nombre y, a continuación, Mi contenido.
        
        ![Menú de suscripción con opciones para Mi contenido.](/tableau/current/es-es/server-linux/es-es/Img/subscribe_remove2.png)
2. Haga clic en Suscripciones.
3. Seleccione la casilla de verificación junto a la vista cuya suscripción desee cancelar, haga clic en Acciones y, a continuación, haga clic en Eliminar suscripción, o bien seleccione la opción de suscripción desee cambiar.

## Reanudar o eliminar suscripciones suspendidas

A veces, las suscripciones fallan debido a un problema con el libro de trabajo o un problema al cargar la vista. Si una suscripción produce más de cinco errores consecutivos, recibirá un correo electrónico de notificación para informarle de que la suscripción se ha suspendido. Hay varias formas de reanudar una suscripción suspendida, si es el propietario o un administrador de la suscripción:

- En la sección Mi contenido de las páginas web de Tableau, se muestra un icono en la columna Última actualización para indicar que la suscripción está suspendida. Seleccione … > Reanudar suscripción para reanudarla.
- En la pestaña Suscripciones del libro de trabajo afectado, se muestra un icono en la columna Última actualización para indicar que la suscripción está suspendida. Seleccione … > Reanudar suscripción para reanudarla.

Recibirá una notificación por correo electrónico cuando la suscripción vuelva a funcionar.

## Consulte también

[Cambiar la configuración de suscripción](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm#change-subscription-settings) en la ayuda de Tableau Desktop y de creación web.

[Administración de nivel de proyecto](https://help.tableau.com/current/online/es-es/projects.htm#project-admin "El enlace abre el artículo en una nueva pestaña del navegador") en la ayuda de Tableau Cloud para saber qué roles en el sitio permiten el uso de todas las funcionalidades del líder de proyectos.