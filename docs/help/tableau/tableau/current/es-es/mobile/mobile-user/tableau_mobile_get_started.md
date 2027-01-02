---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 384cc3198f9a26d983388e4bd18dc4235f478a56d5146651f9f292eb03b0a5d1
title: Introducción a Tableau Mobile
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16d6918649f976b252c68d850154e22f11a58fc6e937552efd2d352d36dd3cff
description: "Consejo: ¿desea implementar Tableau Mobile en su organización?Consulte la Guía de implementación de Tableau Mobile"
---
[Saltar al contenido principal](#main-content)

# Introducción a Tableau Mobile

> [!TIP]
> 
> **Consejo:** ¿desea implementar Tableau Mobile en su organización?Consulte la [Guía de implementación de Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/es-es/admin_mobile_intro.htm).

## Notas de la versión

### Añadido en octubre de 2026

#### Controlar Tableau Mobile con la voz

Ahora puede usar comandos de voz para navegar por el contenido de Tableau y consultar notificaciones y alertas.Actualmente, estos comandos solo están disponibles para iOS.Para usar estos comandos, active primero VoiceOver para iOS.Para obtener la lista completa de comandos de voz, consulte [Navegar mediante comandos de voz (solo iOS)](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_explore.htm#voice).

**Advertencia:** Actualizar a iOS 27 podría impedirle iniciar sesión en Tableau Server o Tableau Cloud.Para obtener más información, consulte [El inicio de sesión de Tableau Mobile puede fallar en iOS 27](https://help.salesforce.com/s/articleView?id=005460854&type=1).

### Añadido en agosto de 2026

#### Comprender los gráficos de métricas con resúmenes de lectores de pantalla

Con la configuración Resúmenes de IA para lectores de pantalla, Tableau Mobile utiliza las capacidades de IA en su dispositivo para generar una descripción de los minigráficos para las métricas de Tableau Pulse.La descripción incluye detalles clave sobre los elementos visuales del gráfico para que pueda comprender sus datos mientras usa VoiceOver en iOS o TalkBack en Android.Ninguno de sus datos se envía al proveedor de IA.Estas descripciones se cifran y almacenan de forma segura en su dispositivo.Para saber cómo modificar los ajustes para Tableau Mobile, consulte [Cambiar la configuración de la aplicación o cambiar de sitio](#Change).

#### Prepararse para la retirada de la aplicación Tableau Mobile para Workspace ONE

La aplicación Tableau Mobile para Workspace ONE para sistemas de administración de aplicaciones móviles se retirará.Si utiliza la aplicación Tableau Mobile para Workspace ONE, póngase en contacto con su administrador para obtener ayuda con la transición a una aplicación diferente.Para obtener más información sobre la retirada de la aplicación, consulte [Implementar la aplicación con la administración de aplicaciones móviles](https://help.tableau.com/current/mobile/mobile-admin/es-es/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management).

### Añadido en julio de 2026

#### Ver sus métricas en modo oscuro

La pestaña Tableau Pulse ahora usa el tema que ha establecido para Tableau Mobile.Puede cambiar el tema en la configuración de Tableau Mobile.

1. Seleccione el icono de menú (☰) en la esquina superior izquierda de la pantalla.
2. Seleccione Configuración.
3. En Tema, seleccione Modo oscuro.

![Pestaña Pulse con métricas en modo oscuro](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_dark_mode_mobile.png)

#### Investigar los detalles de los datos

Ahora puede acceder a los detalles de los datos en Tableau Mobile.Los detalles de los datos contienen información sobre la fuente de datos y los campos utilizados por una vista, así como información de uso para esa vista.Para acceder a los detalles de los datos, en una vista, seleccione la pestaña Acciones (⋯) y, a continuación, seleccione Ver detalles de datos.

Los detalles de los datos forman parte de Tableau Catalog.Para ver los detalles de los datos, su licencia de Tableau debe incluir Data Management y su administrador debe activar Tableau Catalog para su sitio.Para obtener más información, consulte [Acerca de Tableau Catalog](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).

![Opción de menú de detalles de datos en un dashboard](/tableau/current/es-es/mobile/mobile-user/es-es/Img/mobile_data_details1.png)![Detalles de datos que muestran vistas de la hoja](/tableau/current/es-es/mobile/mobile-user/es-es/Img/mobile_data_details2.png)

#### Sincronizar sus métricas cuando su dispositivo esté bloqueado (solo iOS)

Active la nueva configuración de Tableau Mobile para Acceso al sistema para permitir que el widget de métricas de Pulse se sincronice con sus datos incluso cuando su dispositivo esté bloqueado.Si no activa esta configuración, el widget solo se puede sincronizar cuando el dispositivo está desbloqueado.Para obtener más información sobre el widget, consulte [Configurar el widget de Tableau para que muestre métricas en su pantalla de inicio](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#widget).

Los administradores pueden aplicar esta configuración con el ajuste `DisableSystemAccessWhenLocked` de AppConfig.Para obtener más información, consulte [Personalizar Tableau Mobile con AppConfig](https://help.tableau.com/current/mobile/mobile-admin/es-es/admin_mobile_ace.htm).

Esta configuración es para dispositivos iOS.Los dispositivos Android pueden sincronizarse con sus datos cuando están bloqueados sin ninguna configuración adicional.

1. Seleccione el icono de menú (☰) en la esquina superior izquierda de la pantalla.
2. Seleccione Opciones de widget.
3. Seleccione el icono de ajustes en la esquina superior derecha de la pantalla.
4. Marque el botón Acceso al sistema.

![Configuración de acceso al sistema en la pantalla de configuración del widget](/tableau/current/es-es/mobile/mobile-user/es-es/Img/mobile_system_access.png)

### Añadido en mayo de 2026

#### Pasar de una hoja a otra en un libro de trabajo

En un libro de trabajo que tiene varias hojas, ahora puede usar tres dedos para deslizar el dedo entre las hojas.Si desea cambiar a una hoja específica, aún puede usar el icono de vistas en el encabezado para seleccionar esa hoja.

![Pasar de una hoja a otra en el libro de trabajo Superstore](/tableau/current/es-es/mobile/mobile-user/es-es/Img/mobile_switch_sheets.gif)

### Añadido en abril de 2026

#### Supervisar las métricas de Pulse en su pantalla de inicio

Para estar al tanto de sus métricas de Pulse favoritas, agregue el widget de Tableau a su pantalla de inicio.Para que el widget muestre métricas de Pulse, deberá agregar métricas como favoritas y ajustar la configuración de la aplicación para que el widget pueda acceder a sus datos.Para obtener información sobre cómo configurar los ajustes y seleccionar métricas para el widget, consulte [Configurar el widget de Tableau para que muestre métricas en su pantalla de inicio](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#widget).

![Widget que muestra métricas de tiempo de conversación y espera](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_mobile_widget.png)

### Agregado en enero de 2026

#### Desactivar alertas de una métrica

Recibirá una alerta cuando una métrica que está siguiendo cruce un rango de umbral desfavorable o tenga una nueva tendencia desfavorable.Si no desea recibir alertas para una métrica específica, desactive las alertas para esa métrica.Para desactivar las alertas, seleccione el menú de acciones (⋯) de esa métrica y, a continuación, seleccione Desactivar alertas.O desliza el dedo hacia la izquierda en una alerta y luego selecciona Desactivar.

![Deslizar el dedo hacia la izquierda para desactivar la alerta](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_mobile_turn_off_alert.png)

Para ver una lista de las métricas para las que ha desactivado las alertas, seleccione el icono de alertas en la esquina superior derecha de la pantalla de inicio de Pulse y, a continuación, seleccione la pestaña Alertas desactivadas.Si decide que quiere volver a recibir alertas, deslice el dedo hacia la izquierda en una métrica y, a continuación, seleccione Activar.

### Agregado en noviembre de 2025

#### Recibir notificaciones push de cambios importantes en sus métricas

Tableau Mobile ahora le envía alertas como notificaciones push cuando detecta cambios desfavorables en las métricas que sigue.Estas alertas incluyen cuando una métrica cruza un rango de umbral desfavorable y cuando se detecta una nueva tendencia desfavorable.Pulse en una alerta para obtener más información sobre estos cambios en sus datos.

![Notificación móvil de tendencia desfavorable](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_mobile_push_notification.png)

Para recibir notificaciones push, debe activarlas para la aplicación Tableau en su dispositivo.Recibirá estas notificaciones aunque la aplicación Tableau Mobile esté cerrada, siempre que tenga las notificaciones activadas.Si tiene un dispositivo Android, cuando instale la aplicación de Tableau, estas notificaciones se desactivarán de manera predeterminada.

##### Activar notificaciones en Android

1. En su dispositivo Android, vaya a Ajustes > Notificaciones > Notificaciones de aplicaciones.
2. En el menú, seleccione Todas las aplicaciones.
3. Seleccione Tableau.
4. En Categorías de notificación, seleccione Mostrar categorías no utilizadas.
5. Seleccione Otro.
6. Asegúrese de que el botón de Tableau Pulse esté activado.

##### Activar notificaciones en iOS

1. En su dispositivo iOS, vaya a Ajustes > Notificaciones.
2. Seleccione Tableau.
3. Asegúrese de que el botón Permitir notificaciones esté activado.

### Añadido en agosto de 2025

#### Explorar las recomendaciones de Tableau Pulse

Consulte la sección Recomendaciones para usted en la pestaña Pulse para explorar las métricas de tendencia.Al seleccionar el encabezado de recomendaciones, accederá a una pantalla con más recomendaciones.En los sitios con una edición de licencia de Tableau+, también verá las preguntas recomendadas para hacer con Enhanced Q&A.Para obtener más información sobre la visibilidad de estas recomendaciones, consulte [Ocultar y mostrar recomendaciones de Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#pulse-recommendations).

![Recomendaciones de métricas de Tableau Pulse](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_mobile_recommendations.png)

#### Acceder fácilmente a las visualizaciones conectadas a Snowflake

En las visualizaciones que le piden que se conecte a una fuente de datos de Snowflake, Tableau Mobile ahora gestiona la autenticación en la aplicación, por lo que no es necesario abrir un navegador para autenticarse.Para obtener información sobre cómo configurar una conexión de Snowflake, consulte [Configurar OAuth para conexiones de Snowflake](https://help.tableau.com/current/pro/desktop/es-es/snowflake_oauth.htm).

### Añadido en mayo de 2025

#### Agregar y quitar seguidores de la métrica

Ahora puede administrar seguidores para las métricas en la pestaña Pulse en Tableau Mobile.Anteriormente, podía seguir o dejar de seguir las métricas usted mismo, pero no podía agregar a otros como seguidores.

Cuando cambia los filtros de una métrica de Tableau Pulse existente, crea una nueva métrica con ese conjunto de filtros si aún no existe ninguno.Los seguidores de la métrica anterior no se transfieren.Añada seguidores para que otros usuarios puedan seguir la nueva métrica.Para obtener más información, consulte [Administrar seguidores](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#followers).

### Añadido en abril de 2025

#### Silenciar métricas del resumen de información

Tableau Pulse muestra un resumen de información en la parte superior de la pestaña en el que se destaca la información clave de las métricas que sigue.Si no desea que Tableau Pulse incluya información sobre métricas específicas en este resumen, puede silenciar esas métricas.Las métricas silenciadas siguen apareciendo en la sección de métricas que sigue y en los resúmenes, y puede dejar de silenciarlas en cualquier momento.

Para silenciar una métrica, en la pestaña Tableau Pulse, pulse el menú Acciones (...) de la métrica y luego seleccione Silenciar en el resumen de información.La métrica se ignorará la próxima vez que se actualice el resumen de información.Este cambio se aplica a los resúmenes de información en su correo electrónico y resúmenes de Slack, así como a los resúmenes que se muestran en Tableau Mobile y Tableau Cloud.Para obtener más información, consulte [Personalizar la página de inicio y los resúmenes](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#Grouping).

![Opción Silenciar métrica](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_mobile_muting.png)

#### Ajustar filtros para métricas

Ahora puede filtrar por dimensión en las métricas de Tableau Pulse.Anteriormente, podía ver estos filtros en Tableau Mobile, pero no podía ajustarlos.Para obtener más información, consulte [Ajustar filtros para métricas](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#time-filter).

![Ajustar filtros para métricas](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_mobile_filters.png)

### Agregado en marzo de 2025

#### Recibir alertas sobre nuevas tendencias desfavorables

Si Tableau Pulse detecta una nueva tendencia desfavorable en los datos de una métrica que usted sigue, recibirá una notificación en su dispositivo móvil.Para obtener más información, consulte [Recibir alertas sobre información de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_alerts.htm).

![Notificación de nueva tendencia desfavorable de Tableau Pulse](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_mobile_alert.png)

#### Descubrir más información con Enhanced Q&A (Tableau+, solo disponible en inglés)

Las preguntas y respuestas mejoradas (Descubrir) permiten descubrir con mayor facilidad información en grupos de métricas cruciales para el negocio y luego profundizar en la página Descubrir.Como Tableau funciona con inteligencia artificial, puede hacer preguntas con sus propias palabras para obtener respuestas sobre sus datos.

Cuando las métricas en Tableau Pulse se agrupan por fuente de datos, definición o rango de tiempo, Descubrir utiliza algoritmos estadísticos para examinar las métricas agrupadas y mostrar información que es relevante, interesante y que vale la pena investigar.

Enhanced Q&A está disponible como una funcionalidad premium de Tableau+.Para acceder a Enhanced Q&A en Tableau Mobile, seleccione Explorar más en un grupo de métricas.Para obtener más información, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm).

![Tableau Pulse Enhanced Q&A](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_mobile_discover.png)

### Añadido en diciembre de 2024

#### Vea más métricas de Pulse en su teléfono

Un diseño renovado para la pestaña Pulse muestra más métricas en la pantalla para que pueda obtener rápidamente una descripción general de sus datos.Este diseño compacto está disponible para teléfonos.

![Pestaña Pulse de Tableau Mobile que muestra 5 métricas](/tableau/current/es-es/mobile/mobile-user/es-es/Img/pulse_mobile_home_revamp_multi_metrics.png)

### Agregado en octubre de 2024

#### Cambiar entre sitios de Tableau Cloud

El cambiador de sitios ahora está disponible para los usuarios que son miembros de varios sitios de Tableau Cloud.Para saber cómo cambiar de sitio, consulte [Cambiar la configuración de la aplicación o cambiar de sitio](#Change).Para saber cómo facilitar el cambio entre los sitios que administra, consulte [Facilitar a los usuarios el cambio de sitios en Tableau Cloud](https://help.tableau.com/current/mobile/mobile-admin/es-es/admin_mobile_sso.htm#switch).

### Añadido en septiembre de 2024

#### Personalizar la pestaña Pulse (solo Tableau+)

Ahora puede personalizar la pestaña Pulse ordenando y agrupando las métricas para encontrar fácilmente aquellas que son más importantes para usted.Para obtener más información, consulte [Personalizar la pestaña Pulse](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#sort).

### Añadido en julio de 2024

#### Establecer Pulse como la página de inicio

Ahora puede configurar las pestañas Pulse, Explorar o Inicio para que sean su página de inicio en Tableau Mobile.Para obtener más información, consulte [Establecer la página de inicio](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_explore.htm#start).

#### Cambiar el filtro de tiempo en las métricas

Al ver una métrica que sigue, ahora puede ajustar el filtro de tiempo para ver datos de diferentes períodos.Para obtener más información, consulte [Ajustar filtros para métricas](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#time-filter).

### Añadido en junio de 2024

#### Recordatorio de Tableau Pulse

¿Alguna vez se olvidó de verificar sus datos?Tableau Mobile ahora envía un recordatorio cuando no ha abierto Tableau Pulse recientemente, para que nunca se pierda ninguna información.Puede activar o desactivar este recordatorio ajustando la configuración de notificaciones de su dispositivo para Tableau Mobile.

Añadido en marzo de 2024

#### Realice un seguimiento de sus datos y descubra información con Tableau Pulse

Tableau Pulse ya está disponible para todos los sitios de Tableau Cloud.Tableau Mobile le permite ver las métricas de Tableau Pulse que sigue, lo que ofrece la posibilidad de acceder a información personalizada desde cualquier parte.Para obtener más información, consulte [Manténgase al día con las métricas de Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#pulse).Tenga en cuenta que para acceder a Tableau Pulse desde Tableau Mobile, su administrador debe activar Tableau Pulse en su sitio.

Añadido en enero de 2024

#### Pruebe la versión beta de Tableau Pulse

Tableau Pulse ya está disponible en versión beta para Tableau Mobile.Tableau Pulse le permite realizar un seguimiento de las métricas que sigue, descubrir información valiosa y obtener respuestas a preguntas sobre sus datos.Para obtener más información, consulte [Manténgase al día con las métricas de Tableau Pulse](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#pulse).

Agregado en marzo de 2023

#### Cambiar su tema a modo oscuro

Agregamos un nuevo tema de modo oscuro a Tableau Mobile.Para activar el modo oscuro, seleccione Configuración > Tema.Elija entre los valores predeterminados del sistema, que respetarán su preferencia por el modo oscuro si se establece en el nivel del sistema, el modo claro y el modo oscuro.

![Configuración de tema](/tableau/current/es-es/mobile/mobile-user/es-es/Img/mobile_dark_mode.png)

#### Interactuar con los datos subyacentes

Cuando ve los datos subyacentes de una visualización en Tableau Mobile, ahora obtiene una tabla interactiva que puede filtrar por campo.Para ver los datos subyacentes, desde el menú Acciones (…) en una vista, seleccione Descargar > Datos.

Las opciones para Ver datos en Tableau Mobile son las mismas que las de Tableau Cloud o Tableau Server, pero están optimizadas para una pantalla móvil.Debe estar conectado a Tableau Cloud o Tableau Server versión 2023.1 o posterior para ver la nueva experiencia Ver datos.Para obtener información sobre los datos que muestra Ver datos y cómo personalizarlos, consulte [Ver datos subyacentes](https://help.tableau.com/current/pro/desktop/es-es/inspectdata_viewdata.htm).

Agregado en octubre de 2022

#### Una manera más rápida de abrir enlaces

Ahora, cuando abre un enlace de una vista o métrica, recibirá automáticamente la opción para iniciar sesión en el sitio correspondiente antes de redirigirle al contenido.Anteriormente, si no había iniciado sesión, aparecía un error y debía iniciar sesión manualmente en el sitio.Para obtener más información, consulte [Abrir enlaces externos a vistas y métricas](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#deep-links).

## Acerca de Tableau Mobile

Tableau Mobile es la aplicación complementaria para Tableau Cloud y Tableau Server, lo que le da acceso a su sitio de Tableau desde cualquier parte.Disponible para Android e iOS, Tableau Mobile le permite interactuar con el contenido de su sitio y descubrir información de los datos, incluso si no tiene conexión a Internet.

![Pantalla de inicio móvil](/tableau/current/es-es/mobile/mobile-user/es-es/Img/mobile_home.png)

Tableau Mobile permite acceder a visualizaciones, pero no crearlas.Para crear una visualización, utilice Tableau Cloud o Tableau Server en un navegador web.

### Obtener Tableau Mobile

[![Conseguir en Google Play](https://help.tableau.com/tableau/current/es-es/mobile/mobile-user/es-es/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![Descargar en la App Store](https://help.tableau.com/tableau/current/es-es/mobile/mobile-user/es-es/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

Consulte las [especificaciones técnicas de Tableau Mobile](https://www.tableau.com/es-es/products/techspecs#mobile) para ver los requisitos del sistema operativo y dela versión de Tableau.

## Iniciar sesión

Para usar Tableau Mobile, debe iniciar sesión en una cuenta de Tableau Server o Tableau Cloud.Si no tiene una cuenta, puede [registrarse para obtener una versión de prueba de Tableau Cloud](https://www.tableau.com/es-es/products/cloud-bi).

Antes de iniciar sesión, compruebe que está conectado a su VPN corporativa, si es necesario.Si no consigue iniciar sesión después de varios intentos, contacte con el administrador de Tableau.La forma de autenticación puede variar según su entorno de Tableau.

### Comparación entre Tableau Server y Tableau Cloud

Con un navegador web, visite su sitio de Tableau.Para determinar si está utilizando Tableau Server o Tableau Cloud, compare la URL de la barra de direcciones con los siguientes ejemplos.

- Un sitio en Tableau Server:`https://my-server/#/site/my-site/home`
- Un sitio en Tableau Cloud:`https://10az.online.tableau.com/#/site/my-site/home`

No puede iniciar sesión en Tableau Public (https://public.tableau.com) con la aplicación Tableau Mobile.Sin embargo, puede visitar el [sitio web de Tableau Public](https://public.tableau.com) desde el navegador de un dispositivo móvil.

### Inicie sesión en Tableau Server.

1. En Tableau Mobile, seleccione Introducción, si no aparece la pantalla Iniciar sesión.
2. En el campo URL de servidor, escriba la URL de su Tableau Server.Comience con `https://` o `http://` y termine antes del símbolo `/#`.Por ejemplo, `https://my-server`.
    
    **Nota:** si omite `https://` o `http://` en la URL, Tableau Mobile solo intentará establecer conexiones seguras (HTTPS).
    
    HTTP no se utiliza cuando se omite `http://`, porque carece de verificación del servidor y la capacidad de mantener la confidencialidad de las comunicaciones.Si el servidor utiliza HTTP, debe escribir `http://` al principio de la dirección URL para conectarse a ese servidor.
    
    También puede ver una lista de servidores personalizados agregados por el administrador.Seleccione uno de estos servidores para iniciar sesión.
3. Seleccione Conectar al servidor.
    
    Se le dirigirá a la pantalla de inicio de sesión de su servidor.Si no puede iniciar sesión, póngase en contacto con el administrador de Tableau para obtener ayuda.

### Inicie sesión en Tableau Cloud.

1. En Tableau Mobile, seleccione Introducción, si no aparece la pantalla Iniciar sesión.
2. Seleccione Conectar a Tableau Cloud.
3. Se le dirigirá a la pantalla de inicio de sesión de Tableau Cloud.Si no puede iniciar sesión, póngase en contacto con el administrador de Tableau para obtener ayuda.

## Cambiar la configuración de la aplicación o cambiar de sitio

1. Seleccione el icono de menú en la esquina superior izquierda de la pantalla.
2. Seleccione Configuración para cambiar los valores predeterminados de la aplicación.
    
    ![Abra la configuración de Tableau Mobile](/tableau/current/es-es/mobile/mobile-user/es-es/Img/tableau_mobile_settings.gif)
3. Seleccione Cambiar de sitio, luego seleccione el sitio al que desea cambiar.Si el sitio al que desea cambiar no está en la lista, seleccione Desconectar, luego inicie sesión en el nuevo sitio.
    
    ![Opción de menú Cambiar sitio](/tableau/current/es-es/mobile/mobile-user/es-es/Img/tableau_mobile_site_switch.png)