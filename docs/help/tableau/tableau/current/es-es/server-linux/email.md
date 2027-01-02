---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 554ddf167226fc3f0e8b9014aa91faa71305de7565ec7e782a5446a84fdb32a1
title: Configurar notificaciones de eventos del servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/email.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56fcc303dca71ce6c0adda7f7fcbb64a93dab293571fb6d06d9330acb880e8a7
description: Configure Tableau Server event notifications for content updates and other server events.
---
[Saltar al contenido principal](#main-content)

# Configurar notificaciones de eventos del servidor

Un administrador de Tableau Services Manager (TSM) puede configurar Tableau Server para permitir notificaciones para los siguientes eventos:

- Actualizaciones de contenido
    - Extraer fallos (activado de forma predeterminada)
    - Vistas de suscripción para los usuarios (desactivadas de forma predeterminada)
- Supervisión del estado de servidor
    - Cambios de estado del servidor (desactivados de forma predeterminada)
    - Informe de licencias de Desktop (desactivado de forma predeterminada)
- Espacio de la unidad
    - Alertas por correo electrónico cuando el espacio en disco supere o permanezca por debajo de los umbrales preconfigurados (desactivados de forma predeterminada)
    - Registro del historial de uso (habilitado de forma predeterminada)

**Nota:** Debe configurar SMTP para poder configurar las suscripciones o las notificaciones. Para obtener más información, consulte [Configurar la instalación de SMTP](https://help.tableau.com/current/server-linux/es-es/config_smtp.htm).

1. Abra TSM en un navegador:
    
    `https://<tsm-computer-name>:8850`.
    
    Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm).
2. Haga clic en Notificaciones en la pestaña Configuración y haga clic en Eventos.
3. Configure las opciones de notificación para su organización:
    
    - Actualizaciones de contenido
        - Enviar correos electrónicos para errores de actualización de extracciones
            
            Cuando esta opción está activada (opción predeterminada), un administrador del servidor puede configurar las notificaciones por correo electrónico que se enviarán cuando fallen las actualizaciones de las extracciones. Estos mensajes se configuran a nivel de sitio, por tanto, aunque esta opción esté activada, los mensajes no se envían a menos que la opción Enviar correo electrónico a los propietarios de fuentes de datos y libros de trabajo cuando fallan las actualizaciones programadas esté activada para un sitio (esta opción está activada de forma predeterminada). Para obtener información detallada, consulte [Habilitar la programación de la actualización de extracciones y la notificación de errores](https://help.tableau.com/current/server-linux/es-es/schedule_enable.htm).
        - Permitir que los usuarios reciban correos electrónicos para las vistas a las que se han suscrito
            
            Cuando esta opción está activada (no lo está de forma predeterminada), un administrador del servidor puede configurar un sitio para enviar el correo electrónico de la suscripción. Estos mensajes de correo electrónico se configuran a nivel de sitio y solo pueden configurarse cuando esta opción está activada. Para obtener más información, consulte [Configurar un sitio para suscripciones](https://help.tableau.com/current/server-linux/es-es/subscribe.htm).
            
            Cuando los usuarios se suscriben a un libro de trabajo o a una vista, se les envía por correo electrónico una instantánea de la vista de forma programada, de manera que pueden ver las últimas actualizaciones sin tener que iniciar sesión en Tableau Server.
            
            Para permitir a los usuarios adjuntar renderizaciones en PDF en los correos electrónicos de la suscripción, seleccione Permitir a los usuarios añadir archivos adjuntos a las vistas de la suscripción.
    - Supervisión del estado de servidor
        - Envíe correos electrónicos para los eventos de proceso de Tableau Server (arriba, abajo y conmutación por error)
            
            Tableau Server envía un correo electrónico cuando los procesos del motor de datos, almacén de archivos, puerta de enlace o del servidor del repositorio se detienen o reinician o cuando el nodo inicial de Tableau Server se detiene o se reinicia.
            
            Si ejecuta una instalación de un solo servidor (todos los procesos se ejecutan en el mismo equipo), las alertas de estado solo se envían cuando está activo Tableau Server. No se envían alertas DOWN. Si está ejecutando una instalación distribuida configurada para realizar la conmutación por error, un mensaje de alerta de inactividad (DOWN) indica que falló la instancia activa del repositorio o del motor de datos, y las alertas de actividad (UP) subsiguientes indican que la instancia pasiva (repositorio) o la segunda instancia (motor de datos) de ese proceso se ha hecho cargo.
            
            **Nota:** Tableau Server está diseñado para autocorregirse. Si un servicio o proceso deja de responder o deja de funcionar, Tableau Server intenta reiniciarlo. Esto puede tardar entre 15 y 30 minutos en completarse. Debido a esto, reaccionar inmediatamente a las alertas de servicio o proceso puede ser contraproducente, especialmente en una instalación con servicios redundantes que pueden manejar solicitudes mientras se reinicia.
        - Habilitar la creación de informes de licencias de Tableau Desktop
            
            La generación de informes de licencia tiene lugar en Tableau Desktop y se envía a Tableau Server. Cuando esta opción está habilitada, Tableau Server generará y mostrará el informe administrativo para los informes de licencias de escritorio. Para obtener información sobre el informe, consulte [Uso de licencias de Tableau Desktop](https://help.tableau.com/current/server-linux/es-es/adminview_desktop_license_usage.htm).
        - Espacio de la unidad
            
            Active las notificaciones (alertas) para el espacio en disco restante de Tableau Server.
            
            - Enviar correos electrónicos cuando el espacio de disco no utilizado se encuentre por debajo de los umbrales
                
                Puede configurar Tableau Server para enviar notificaciones por correo electrónico si el uso del espacio en disco de cualquier nodo sobrepasa un umbral o permanece por debajo de este. También puede configurar la frecuencia con la que se envían las notificaciones de umbral.
                
                Hay dos umbrales que debe establecer: el umbral de advertencia y el umbral crítico. Los umbrales se expresan en porcentaje de espacio en disco restante. El umbral crítico debe ser inferior al nivel de advertencia.
                
                También se especifica la opción Enviar alerta de umbral cada vez. Esto determina con qué frecuencia (en minutos) se deben enviar notificaciones de advertencia y notificaciones críticas. El valor predeterminado es de 60 minutos.
            - Grabar información sobre el uso del espacio en disco y las violaciones de los umbrales para su uso en vistas administrativas personalizadas
                
                Cuando se configura Tableau Server para registrar el uso del espacio en disco, se guarda información del espacio libre en disco en el repositorio y se puede consultar el historial de uso mediante las vistas administrativas.
4. Haga clic en Guardar cambios pendientes cuando haya introducido dicha información.
5. Haga clic en Cambios pendientes, en la parte superior de la página:
    
    ![Barra de herramientas de Tableau Server Manager que indica que hay cambios pendientes.](/tableau/current/es-es/server-linux/es-es/Img/tsm-ui-pending-changes-btn.png)
6. Haga clic en Aplicar cambios y reiniciar.

Los distintos valores de notificación descritos se pueden establecer por separado con el comando [tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration_tsm.htm#TSMSet). También tiene la opción de crear un archivo JSON y pasar todos los valores de configuración en una operación. Ambos métodos se describen en esta sección.

### Establecer valores de notificación por separado

En la siguiente tabla se muestran los pares de clave-valor que se asignan a los eventos de notificación que se han descrito en este tema. Utilice el comando [tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration_tsm.htm#TSMSet) con la siguiente sintaxis para establecer un único par de clave-valor:

`tsm configuration set -k <config.key> -v <config_value>`

Por ejemplo, para habilitar las notificaciones de error de trabajos, deberá ejecutar el siguiente comando:

`tsm configuration set -k backgrounder.notifications_enabled -v true`

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"><col style="width: 25%;"></colgroup><tbody><tr><th>Opción de notificación</th><th>Clave</th><th>Valor</th></tr><tr><td>Errores de extracción o de ejecución de flujos</td><td><code>backgrounder.notifications_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Habilitar vistas de suscripción para el usuario</td><td><code>subscriptions.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Habilitar archivos PDF adjuntos para suscripciones</td><td><code>subscriptions.attachments_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Tamaño máximo de los archivos adjuntos (MB) para las notificaciones de suscripción</td><td><code>subscriptions.max_attachment_size_megabytes</code></td><td>valor entero, por defecto es <code>150</code></td></tr><tr><td>Cambios en el estado de servidor</td><td><code>svcmonitor.notification.smtp.enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Generación de informes de licencia</td><td><code>features.DesktopReporting</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Umbrales de espacio restante: habilitar notificaciones por correo electrónico</td><td><code>storage.monitoring.email_enabled</code></td><td><code>true</code> | <code>false</code></td></tr><tr><td>Umbrales de espacio restante: advertencia con porcentaje</td><td><code>storage.monitoring.warning_percent</code></td><td>Valor entero (por ejemplo, <code>20</code>)</td></tr><tr><td>Umbrales de espacio restante: crítico con porcentaje</td><td><code>storage.monitoring.critical_percent</code></td><td>Valor entero (por ejemplo, <code>15</code>)</td></tr><tr><td>Establecer un intervalo de correo electrónico</td><td><code>storage.monitoring.email_interval_min</code></td><td>Valor entero en minutos (por ejemplo, <code>25</code>)</td></tr><tr><td>Registro del historial de uso</td><td><code>storage.monitoring.record_history_enabled</code></td><td><code>true</code> | <code>false</code></td></tr></tbody></table>

Cuando haya terminado de establecer los valores, deberá ejecutar el siguiente comando:

`tsm pending-changes apply`

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).

### Establecer todos los valores de notificación con un solo archivo JSON

Para aplicar todas las opciones de notificación con una única configuración, puede pasar un archivo JSON.

Copie y edite la plantilla siguiente para crear un archivo para su configuración.

{
  "configKeys": {
    "backgrounder.notifications\_enabled": true,
    "subscriptions.enabled": true,
    "subscriptions.attachments\_enabled": true,
    "subscriptions.max\_attachment\_size\_megabytes": 150,
    "svcmonitor.notification.smtp.enabled": true,
    "features.DesktopReporting": true,
    "storage.monitoring.email\_enabled": true,
    "storage.monitoring.warning\_percent": 20,
    "storage.monitoring.critical\_percent": 15,
    "storage.monitoring.email\_interval\_min": 25,
    "storage.monitoring.record\_history\_enabled": true
  }
}

Cuando haya guardado el archivo, páselo con el siguiente comando:

`[tsm settings import](https://help.tableau.com/current/server-linux/es-es/cli_settings_tsm.htm#TSMSet) -f <path-to-file.json>`

Para aplicar los cambios, ejecute el siguiente comando:

`tsm pending-changes apply`

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).