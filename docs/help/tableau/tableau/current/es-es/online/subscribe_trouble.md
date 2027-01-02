---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1ba974c02e08d572c43dc2eba5aca3a0c73d101f405489e17c5546d5e65a6ae
title: Solucionar problemas relacionados con las suscripciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/online/es-es/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b549b7595b5d08192a7a6039c329ba4b4adc8c1c39cdd81d605eb3db38a6a586
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas relacionados con las suscripciones

## "La instantánea de vista en este correo electrónico no se pudo renderizar correctamente."

Puede haber diversas razones para recibir una suscripción con este mensaje de error:

- **Falta de credenciales**: algunas vistas se publican con credenciales incrustadas.Puede que reciba el error anterior si las credenciales incrustadas están desfasadas o si la vista se ha vuelto a publicar sin las credenciales incrustadas.
- **Base de datos temporalmente fuera de servicio**: Si la vista tiene una conexión con una base de datos de acceso en tiempo real y esa base de datos se encontraba fuera de servicio cuando se generó la suscripción, es posible que aparezca el error anterior.

## No se pueden ver las imágenes en los correos electrónicos

Para que se muestren las imágenes del contenido de un correo electrónico de suscripción, los usuarios suscritos a vistas, además de los permisos de Vista, también deben tener permisos de Descargar imagen/PDF.Para obtener más información, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm#permissioncapabilities).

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

Si puede ver una vista en Tableau Server y tiene el icono de suscripción (![Icono de suscripción.](/tableau/current/es-es/online/es-es/Img/subscribe_icon.png)) en la esquina superior derecha, puede suscribirse a ella.

Para suscribirse a una vista, la vista a la cual desea suscribirse debe tener credenciales insertadas para su fuente de datos o no confiar en absoluto en las credenciales.Algunos ejemplos incluyen un libro de trabajo que se conecta a una extracción que no se actualiza o un libro de trabajo, cuyos datos están en un archivo que se incluyó en el libro de trabajo en el momento de la publicación.La incrustación de credenciales es un paso que se realiza en Tableau Desktop (consulte la [ayuda de Tableau](https://help.tableau.com/current/pro/desktop/es-es/publishing_sharing_authentication.htm) para obtener detalles).

## Sin icono de suscripción

Puede ocurrir que se pueda ver una vista, pero no suscribirse a ella.Esto puede suceder :

- **La vista utiliza una conexión de base de datos en tiempo real**: esto ocurre para las vistas con conexiones de base de datos de acceso en tiempo real, donde se piden las credenciales de la base de datos la primera vez que hace clic en la vista.Una suscripción incluye una vista (o libro de trabajo), datos y un programa.Para entregar los datos necesarios para la vista, Tableau Server necesita credenciales de la base de datos incrustadas o datos que no requieran credenciales.Cuando se trata de las conexiones de la base de datos de acceso en tiempo real, Tableau Server no tiene las credenciales correspondientes, solo los usuarios individuales. Esta es la razón por la cual solo puede suscribirse a vistas que no requieren credenciales o las tienen incrustadas.
- **Una conexión de base de datos en tiempo real utiliza la autenticación de OAuth**: Es posible que un usuario no pueda suscribirse a la vista si la credencial de OAuth no está insertada con la fuente de datos en tiempo real ni guardada con el almacén de claves del usuario, o si el token de actualización de OAuth ha caducado.

## Archivos adjuntos que faltan

Puede agregar un archivo adjunto en formato PDF a su suscripción si su administrador lo tiene habilitado.Si en su suscripción falta el archivo PDF adjunto, puede deberse a que el tamaño del mismo supere el límite del servidor de correo electrónico.En Tableau Cloud, cada sitio tiene un tamaño máximo de correo electrónico de 2 MB.Para obtener más información, consulte [Capacidad de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_site_capacity.htm).  

A partir de Tableau 2024.1, podrá enviar correos electrónicos con su propio servidor de envío, lo que le permitirá enviar archivos adjuntos con un tamaño máximo de correo electrónico de 10 MB.

Para habilitar esta funcionalidad, navegue hasta la configuración del sitio, busque la sección Personalizar notificaciones por correo electrónico y marque la casilla junto a Utilizar su servidor SMTP.

Nota: Si utiliza su propio servidor de envío, Tableau intentará enviar un correo electrónico de suscripción con un subconjunto del archivo adjunto que esté por debajo del límite de 10 MB, pero esto no está garantizado.Si Tableau no puede enviar el archivo adjunto, verá un mensaje informándole de que el archivo adjunto es demasiado grande para enviarlo.

## Suscripciones suspendidas

De forma predeterminada, las suscripciones se suspenden tras 5 errores de suscripción consecutivos.

### Reanudar suscripciones suspendidas

Los propietarios de suscripciones pueden reanudar las suscripciones:

- Desde la pestaña Mi suscripción, en Configuración de contenido
- Desde la pestaña Suscripciones, por libro de trabajo

Cuando se reanuda una suscripción, el recuento de errores de alerta vuelve a cero.La suscripción se volverá a evaluar en la siguiente evaluación programada.

### No se puede establecer la frecuencia de suscripción en "Cuando se actualizan los datos"

Puede establecer suscripciones para que se ejecuten cuando se actualice una extracción si el libro de trabajo usa una conexión a una extracción publicada.Al crear o modificar una suscripción, es posible que no vea la opción Frecuencia si el libro de trabajo utiliza:

- Una actualización de extracción mediante Tableau Bridge
- Más de una actualización de extracción
- Una conexión de datos en tiempo real

**Nota**: Si la fuente de datos de un libro de trabajo contiene varias conexiones donde una conexión es a una extracción publicada y la otra conexión requiere Tableau Bridge, es posible que pueda establecer la frecuencia de suscripción en Cuando se actualizan los datos.Si se selecciona, la suscripción se ejecutará en la actualización de extracción, no en la actualización de Tableau Bridge.

## Faltan advertencias de calidad de los datos o etiquetas de confidencialidad

Las advertencias de calidad de los datos y las etiquetas de confidencialidad se incluyen en los correos electrónicos de suscripción cuando:

- Tableau Server o Tableau Cloud obtienen licencia con Data Management.Para obtener más información, consulte [Acerca de Data Management](https://help.tableau.com/current/online/es-es/dm_overview.htm)
- Tableau Catalog está habilitado.Para obtener más información, consulte [Habilitar Tableau Catalog](https://help.tableau.com/current/online/es-es/dm_catalog_enable.htm).
- En la configuración del sitio, la casilla de verificación de Etiquetas de datos de alta visibilidad en vistas y suscripciones a libros de trabajo está seleccionada.(En versiones anteriores, la casilla de verificación está en Advertencias de calidad de los datos en suscripciones.)