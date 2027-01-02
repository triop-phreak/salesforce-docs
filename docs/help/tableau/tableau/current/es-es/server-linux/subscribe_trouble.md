---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 581ffe7c7cfc62df2a0c9cc00076f094fa093c298a4d59dcfc4d7682ee8a280d
title: Solucionar problemas relacionados con las suscripciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33a82ed4a6e21bf77637e5ad83b8e76f6ffbf33b4ce4916798b4806baae095bc
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas relacionados con las suscripciones

## "La instantánea de vista en este correo electrónico no se pudo renderizar correctamente."

Puede haber diversas razones para recibir una suscripción con este mensaje de error:

- **Falta de credenciales**: algunas vistas se publican con credenciales incrustadas.Puede que reciba el error anterior si las credenciales incrustadas están desfasadas o si la vista se ha vuelto a publicar sin las credenciales incrustadas.
- **Base de datos temporalmente fuera de servicio**: Si la vista tiene una conexión con una base de datos de acceso en tiempo real y esa base de datos se encontraba fuera de servicio cuando se generó la suscripción, es posible que aparezca el error anterior.
- **Tiempo de espera del proceso en segundo plano**: De forma predeterminada, el proceso en segundo plano que controla las suscripciones tiene un valor de tiempo de espera de 30 minutos por vista para la representación de una vista.Si la representación de una vista supera este límite de tiempo, la siguiente vista del libro da como resultado un trabajo con errores debido al tiempo de espera.En la mayoría de los casos, este tiempo predeterminado es tiempo suficiente.Sin embargo, si el proceso de fondo está controlando un dashboard extraordinariamente grande y complejo, es posible que no sea tiempo suficiente.Puede revisar la vista de administrador de [Tareas de fondo para no extractos](https://help.tableau.com/current/server-linux/es-es/adminview_backgrnd_nonextract.htm) para ver si ese es el caso.Para aumentar el umbral del límite de tiempo de espera, utilice el comando `tsm configuration set` `[subscriptions.timeout](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#subscriptions_timeout)`.

## No se pueden ver las imágenes en los correos electrónicos

Para que se muestren las imágenes del contenido de un correo electrónico de suscripción, los usuarios suscritos a vistas, además de los permisos de Vista, también deben tener permisos de Descargar imagen/PDF.Para obtener más información, consulte [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm#permissioncapabilities).

## No se pueden ver las extensiones ni los objetos de Pulse

En Tableau Cloud 2026.1 y versiones posteriores, puede descargar o suscribirse a vistas que incluyan extensiones u objetos de dashboard de Pulse.Esta funcionalidad se amplió en Tableau 2026.3 para incluir miniaturas de libros de trabajo recién publicados, correos electrónicos de alertas de datos y exportaciones de imágenes mediante la API de REST.

A partir de Tableau Server 2026.3.1, esta funcionalidad de exportación ampliada está disponible para las implementaciones de Tableau Server con el fin de admitir la generación de salida estática en vistas que contienen zonas de extensión.Esta actualización permite generar una salida estática que refleja con precisión las extensiones, las zonas web, las aplicaciones de datos y los objetos de imagen.Al igual que Tableau Cloud, admite descargas de usuarios, suscripciones, miniaturas, alertas basadas en los datos y salidas de la API de REST.

En determinadas condiciones, las salidas recién generadas podrían seguir mostrando estos objetos basados en la web en blanco si no se cumplen los requisitos de compatibilidad.

Si sus objetos web están en blanco, compruebe estos requisitos de compatibilidad:

**Tipos de extensiones:**

- **Tableau Cloud:** Solo se admiten extensiones de confianza de Tableau (disponibles en Tableau Exchange) y objetos de dashboard de Pulse.Si el dashboard usa una extensión habilitada para la red, el objeto aparece en blanco en la imagen de suscripción.
- **Tableau Server:** Los objetos de dashboard de Pulse no son compatibles y aparecen en blanco.Las extensiones habilitadas para la red, las extensiones autoalojadas o alojadas por socios, los objetos de página web y los objetos de imagen web se admiten si Tableau Server puede acceder a ellos.Un objeto aparece en blanco si las directivas de red o la configuración del firewall bloquean el acceso a su contenido.Póngase en contacto con el administrador del servidor para confirmar el acceso.

**Disponibilidad del servicio (Tableau Server):** El servicio de instantáneas de contenido web representa las extensiones y el contenido web en las suscripciones.Si un administrador ha deshabilitado el servicio, estos objetos aparecen en blanco, porque la suscripción recurre a la exportación de imágenes heredada.Póngase en contacto con el administrador del servidor para confirmar que el servicio está habilitado.

**Vistas o extensiones de larga ejecución:** Cuando las vistas complejas de Tableau o el contenido renderizado en la web tardan más en cargarse, es posible que el servicio de instantáneas de contenido web capture la imagen antes de que se complete la renderización.Esto puede dar lugar a imágenes de instantáneas que muestren un icono de carga o zonas incompletas.Para evitar este problema, optimice la vista mediante prácticas estándar para solucionar problemas de rendimiento a fin de reducir el tiempo de carga.

**Ver estado:** Las suscripciones se representan en función de la versión publicada de la vista o de una vista personalizada guardada.Los cambios o selecciones no guardados no aparecen en el correo electrónico de suscripción.

**Formato de archivo de exportación:** Los objetos de extensión y Pulse solo se representan cuando las suscripciones se entregan en formatos de imagen y actualmente no se admiten en archivos PDF adjuntos.Además, PNG es actualmente el único formato admitido para las exportaciones de la API de REST que contienen zonas de extensión; los desarrolladores deben abstenerse de especificar el formato SVG para estas exportaciones.

**Guardar libros de trabajo:** Asegúrese de que el libro de trabajo esté guardado después de agregar una extensión de visualización en la creación web para que el motor de suscripción pueda acceder al nuevo contenido.Asimismo, si los libros de trabajo publicados más antiguos muestran miniaturas en blanco, volver a publicarlos manualmente actualiza sus miniaturas en Tableau Cloud y Tableau Server.

## No es posible suscribirse

Si puede ver una vista en Tableau Server y tiene el icono de suscripción (![Icono de suscripción.](/tableau/current/es-es/server-linux/es-es/Img/subscribe_icon.png)) en la esquina superior derecha, puede suscribirse a ella.

Para suscribirse a una vista, debe configurar Tableau Server correctamente (como se describe en [Administrar suscripciones](https://help.tableau.com/current/server/es-es/subscribe.htm)) y la vista a la cual desea suscribirse debe tener credenciales insertadas para su fuente de datos o no confiar en absoluto en las credenciales.Algunos ejemplos incluyen un libro de trabajo que se conecta a una extracción que no se actualiza o un libro de trabajo, cuyos datos están en un archivo que se incluyó en el libro de trabajo en el momento de la publicación.La incrustación de credenciales es un paso que se realiza en Tableau Desktop (consulte la [ayuda de Tableau](https://help.tableau.com/current/pro/desktop/es-es/publishing_sharing_authentication.htm) para obtener detalles).

## Sin icono de suscripción

Puede ocurrir que se pueda ver una vista, pero no suscribirse a ella.Esto puede suceder por varios motivos:

- **No se ha programado ninguna suscripción**: si no se ha programado ninguna suscripción o si se han deshabilitado todos los programas de suscripción, no aparecerá el icono de suscripción.Para establecer un programa de suscripciones, consulte [Crear o modificar un programa](https://help.tableau.com/current/server/es-es/schedule_manage_create.htm).
- **La vista utiliza una conexión de base de datos en tiempo real**: esto ocurre para las vistas con conexiones de base de datos de acceso en tiempo real, donde se piden las credenciales de la base de datos la primera vez que hace clic en la vista.Una suscripción incluye una vista (o libro de trabajo), datos y un programa.Para entregar los datos necesarios para la vista, Tableau Server necesita credenciales de la base de datos incrustadas o datos que no requieran credenciales.Cuando se trata de las conexiones de la base de datos de acceso en tiempo real, Tableau Server no tiene las credenciales correspondientes, solo los usuarios individuales. Esta es la razón por la cual solo puede suscribirse a vistas que no requieren credenciales o las tienen incrustadas.

- **Tableau Server se ha configurado para la autenticación de confianza**: también podrá ver una vista pero no podrá suscribirse a ella (sin icono de suscripción) si Tableau Server se configura para autenticación confiable.Consulte [Comprobar el acceso a suscripciones](https://help.tableau.com/current/server/es-es/subscribe_alert_access.htm) para obtener más información.

- **Una conexión de base de datos en tiempo real utiliza la autenticación de OAuth**: Es posible que un usuario no pueda suscribirse a la vista si la credencial de OAuth no está insertada con la fuente de datos en tiempo real ni guardada con el almacén de claves del usuario, o si el token de actualización de OAuth ha caducado.

## Recepción de suscripciones no válidas o que no funcionan suscripciones

Si configuró suscripciones en instancias de pruebas o desarrollo de Tableau Server, además de la instancia de producción, deshabilite las suscripciones de las instancias que no son de producción.Mantener las suscripciones habilitadas en todas las instancias puede ocasionar que los usuarios reciban suscripciones que parecen válidas, pero que no funcionan, o que reciban suscripciones incluso si ya no están suscritos a la vista o el libro de trabajo.

## Archivos adjuntos que faltan

Puede agregar un archivo adjunto en formato PDF a su suscripción si su administrador lo tiene habilitado.Si en su suscripción falta el archivo PDF adjunto, puede deberse a que el tamaño del mismo supere el límite del servidor de correo electrónico o el límite máximo establecido por los administradores del servidor.En Tableau Server, el límite de tamaño de los archivos PDF adjuntos a las suscripciones se puede ajustar a través de la opción `subscriptions.max_attachment_size_megabytes` de tsm configuration.Para obtener más información, consulte [Configurar notificaciones de eventos del servidor](https://help.tableau.com/current/server-linux/es-es/email.htm) y [Configurar un sitio para suscripciones](https://help.tableau.com/current/server-linux/es-es/subscribe.htm).

A partir de Tableau 2024.1, podrá enviar correos electrónicos con su propio servidor de envío, lo que le permitirá enviar archivos adjuntos con un tamaño máximo de correo electrónico de 10 MB.

Para habilitar esta funcionalidad, navegue hasta la configuración del sitio, busque la sección Personalizar notificaciones por correo electrónico y marque la casilla junto a Utilizar su servidor SMTP.

Nota: Si utiliza su propio servidor de envío, Tableau intentará enviar un correo electrónico de suscripción con un subconjunto del archivo adjunto que esté por debajo del límite de 10 MB, pero esto no está garantizado.Si Tableau no puede enviar el archivo adjunto, verá un mensaje informándole de que el archivo adjunto es demasiado grande para enviarlo.

## Suscripciones suspendidas

De forma predeterminada, las suscripciones se suspenden tras 5 errores de suscripción consecutivos.Para cambiar el número de umbral de errores de suscripción que se permiten antes de la suspensión, use la opción de configuración de TSM, `backgrounder.subscription_failure_threshold_for_run_prevention`.De este modo, se establece el umbral del número de suscripciones con errores consecutivas que se permiten antes de que se suspenda la suscripción.Este ajuste afecta a todo el servidor.

Solo los administradores del servidor pueden configurar el número de umbral de errores de suscripción permitidos antes de que se suspenda la suscripción.Para obtener más información sobre la configuración de este umbral, consulte [Configurar un servidor para suscripciones](https://help.tableau.com/current/server/es-es/subscribe.htm#suspended-subscriptions).

De forma predeterminada, los administradores no reciben correos electrónicos cuando se suspende una suscripción, pero pueden optar por recibir los correos de suspensión en cada sitio, a través de **Configuración de mi cuenta**.

### Reanudar suscripciones suspendidas

Los administradores y los propietarios de suscripciones pueden reanudar las suscripciones de diferentes formas:

- Desde la pestaña Mi suscripción, en Configuración de contenido
- Desde la pestaña Suscripciones, por libro de trabajo
- Desde la pestaña Suscripciones, en tareas (solo administradores del servidor)

Cuando se reanuda una suscripción, el recuento de errores de alerta vuelve a cero.La suscripción se volverá a evaluar en la siguiente evaluación programada.

### No se puede establecer la frecuencia de suscripción en "Cuando se actualizan los datos"

Puede establecer suscripciones para que se ejecuten cuando se actualice una extracción si el libro de trabajo usa una conexión a una extracción publicada.Al crear o modificar una suscripción, es posible que no vea la opción Frecuencia si el libro de trabajo utiliza:

- Más de una actualización de extracción
- Una conexión de datos en tiempo real

## Las suscripciones no llegan ("Error al enviar correo electrónico.No es posible enviar el comando al host SMTP.")

Es posible que vea el error anterior en el Visor de eventos de Windows si las suscripciones no llegan y su servidor SMTP usa sesiones cifradas (TLS).Para enviar suscripciones a un servidor SMTP configurado con TLS, debe configurar SMTP seguro en Tableau Server.Consulte [Configurar la instalación de SMTP](https://help.tableau.com/current/server-linux/es-es/config_smtp.htm#conf).Si aparece este error, tenga en cuenta que, aun así, Tableau Server indicará que las suscripciones se están enviando en la vista administrativa [Tareas de fondo para elementos que no son extracciones](https://help.tableau.com/current/server/es-es/adminview_backgrnd_nonextract.htm).

## Faltan advertencias de calidad de los datos o etiquetas de confidencialidad

Las advertencias de calidad de los datos y las etiquetas de confidencialidad se incluyen en los correos electrónicos de suscripción cuando:

- Tableau Server o Tableau Cloud obtienen licencia con Data Management.Para obtener más información, consulte [Acerca de Data Management](https://help.tableau.com/current/server-linux/es-es/dm_overview.htm)
- Tableau Catalog está habilitado.Para obtener más información, consulte [Habilitar Tableau Catalog](https://help.tableau.com/current/server-linux/es-es/dm_catalog_enable.htm).
- En la configuración del sitio, la casilla de verificación de Etiquetas de datos de alta visibilidad en vistas y suscripciones a libros de trabajo está seleccionada.(En versiones anteriores, la casilla de verificación está en Advertencias de calidad de los datos en suscripciones.)