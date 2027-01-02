---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc13db05d4b327a3b379b40ef7d754516a99a8c365be82e09bfcb8dede215e62
title: Configurar la instalación de SMTP
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_smtp.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 813d6520528480f4c4d2df46240a47c583d0cecc4254e688f9e9adf150da7ce2
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Saltar al contenido principal](#main-content)

# Configurar la instalación de SMTP

Tableau Server puede enviar un correo electrónico a los administradores de servidores sobre errores del sistema y a los usuarios sobre vistas suscritas y alertas basadas en los datos. Sin embargo, primero hay que configurar el servidor SMTP que Tableau Server usa para enviar un correo electrónico. Tras configurar SMTP, complete los pasos para configurar las notificaciones ([Configurar notificaciones de eventos del servidor](https://help.tableau.com/current/server-linux/es-es/email.htm)); después, cuando inicie o reinicie el servidor, activará una notificación de correo electrónico, que confirma que ha establecido las notificaciones correctamente.

Para configurar SMTP, debe reiniciar los servicios de Tableau Server.

## SMTP seguro

Para habilitar y configurar TLS para SMTP, debe utilizar el TSM CLI como se describe en este tema. Tableau Server solo admite STARTTLS (TLS oportunista o explícito).

Si su organización no utiliza certificados públicos para verificar las conexiones TLS, puede cargar un certificado privado en Tableau Server para verificar las conexiones de confianza. Para obtener más información, consulte el comando [tsm security custom-cert add](https://help.tableau.com/current/server-linux/es-es/cli_security_tsm.htm#custom-cert-add).

También puede configurar SMTP TLS para el cifrado con tan solo desactivar el proceso de validación del certificado. Para obtener más información, consulte la sección _Referencia del archivo de configuración_ en la pestaña _Usar el CLI de TSM_ a continuación.

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm).
2. Haga clic en Notificaciones en la pestaña Configuración y haga clic en Servidor de correo electrónico.
3. Introduzca la información de configuración de SMTP de su organización:
4. Haga clic en Guardar cambios pendientes cuando haya introducido dicha información.
5. Haga clic en Cambios pendientes, en la parte superior de la página:
    
    ![Barra de herramientas de Tableau Server Manager que indica que hay cambios pendientes.](/tableau/current/es-es/server-linux/es-es/Img/tsm-ui-pending-changes-btn.png)
6. Haga clic en Aplicar cambios y reiniciar.
7. Ejecute el comando `tsm email test-smtp-connection` para ver y verificar la configuración de la conexión. Consulte [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/es-es/cli_email.htm#tsm).

En el caso de la configuración inicial de SMTP, se recomienda utilizar la plantilla de archivo de configuración siguiente para crear un archivo .json. También puede establecer cualquier clave de configuración única de las que aparecen abajo con la sintaxis descrita en [tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration_tsm.htm#TSMSet).

1. Copie la siguiente plantilla de json en un archivo.
    
    **Importante**: La siguiente plantilla incluye opciones comunes para la mayoría de las implementaciones. Después de copiar la plantilla a un archivo de texto, debe editar los valores de opción para los requisitos del servidor SMTP. Es posible que tenga que eliminar o agregar opciones. Consulte la sección de referencia que aparece a continuación para obtener más información sobre todas opciones compatibles de las claves de SMTP.
    
    {
    "configKeys": {
    	"svcmonitor.notification.smtp.server": "_SMTP server host name_",
    	"svcmonitor.notification.smtp.send\_account": "_SMTP user name_",
    	"svcmonitor.notification.smtp.port": 443,
    	"svcmonitor.notification.smtp.password": "_SMTP user account password_",
    	"svcmonitor.notification.smtp.ssl\_enabled": true,
    	"svcmonitor.notification.smtp.from\_address": "_From email address_",
    	"svcmonitor.notification.smtp.target\_addresses": "_To email address1,address2_",
    	"svcmonitor.notification.smtp.canonical\_url": "_Tableau Server URL_"
    	}
    }
2. Ejecute el comando `tsm settings import -f file.json` para pasar el archivo json con los valores correspondientes a Tableau Services Manager para configurar Tableau Server para SMTP. Tableau Services Manager validará los valores de entidad.
3. Ejecute el comando `tsm pending-changes apply` para aplicar los cambios. Consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).
4. Ejecute el comando `tsm email test-smtp-connection` para ver y verificar la configuración de la conexión. Consulte [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/es-es/cli_email.htm#tsm).

### Referencia de configuración de la interfaz de línea de comandos de SMTP

Esta tabla enumera todas las opciones que se pueden usar para configurar SMTP con la interfaz de línea de comandos de TSM.

<table style="width: 100%;" class="simple-table"><thead><tr><th>Opción</th><th>Descripción</th></tr></thead><tbody><tr><td><code>svcmonitor.notification.smtp.server</code></td><td>Dirección del servidor SMTP.<p>Ejemplo:</p><p><code>"svcmonitor.notification.smtp.server": "mail.example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.send_account</code></td><td>Nombre de usuario de la cuenta SMTP.</td></tr><tr><td><code>svcmonitor.notification.smtp.port</code></td><td>Número de puerto del servidor SMTP. El valor predeterminado es 25.</td></tr><tr><td><code>svcmonitor.notification.smtp.password</code></td><td>Contraseña para la cuenta del servidor SMTP.<p>Ejemplo:</p><p><code>"svcmonitor.notification.smtp.password":"password"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_enabled</code></td><td>Especifica si la conexión con el servidor SMTP está cifrada. El valor predeterminado es false.</td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_required</code></td><td><p>Si está habilitado, Tableau Server se negará a conectarse a servidores SMTP sin usar TLS. La opción <code>svcmonitor.notification.smtp.ssl_enabled</code> también debe establecerse en true.</p><p>El valor predeterminado es false.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_check_server_identity</code></td><td><p>Si se establece en "true", Tableau Server comprobará la identidad del servidor SMTP tal y como se especifica en el <a href="http://www.ietf.org/rfc/rfc2595.txt" target="_blank">RFC 2595</a>. Estas comprobaciones adicionales basadas en el contenido del certificado del servidor tienen por objeto evitar los ataques del tipo "man-in-the-middle".</p><p>El valor predeterminado es false.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_trust_all_hosts
						</code></td><td><p>Cuando utilice TLS, confiar en los certificados de todos los servidores de correo e ignorar la validez de la cadena de confianza del certificado. Al establecer esta clave como "true", TLS solo se utilizará para cifrar el tráfico al host SMTP.</p><p>El valor predeterminado es false.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_ciphers
						</code></td><td><p>Los conjuntos de conjuntos de cifrado predeterminados y compatibles están definidos por la versión de JDK que se instala con Tableau Server. Consulte la sección a continuación, <a href="#TLS_ciphers" class="xref">Cifrados TLS</a>, para una lista de cifrados compatibles y predeterminados.</p><p>Para actualizar los conjuntos de cifrado utilizados por Tableau Server para las conexiones SMTP TLS, introduzca una lista blanca de conjuntos de cifrado separados por espacios para este valor. Por ejemplo, <code>"TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256 TLS_DHE_DSS_WITH_AES_128_GCM_SHA256 TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_versions
						</code></td><td><p>Las versiones predeterminadas de TLS habilitadas en esta versión de Tableau Server son TLSv1, TLSv1.1, TLSv1.2 y TLSv1.3.</p><p>La compatibilidad de la versión TLS se define con la versión de JDK que se instala con Tableau Server.</p><p>Las versiones compatibles de TLS son <code>SSLv2Hello, SSLv3, TLSv1, TLSv1.1, TLSv1.2, TLSv1.3</code>.</p><p>Para actualizar las versiones utilizadas por Tableau Server para las conexiones SMTP TLS, introduzca una lista blanca de versiones para este valor. Por ejemplo, <code>"TLSv1.2 TLSv1.3"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.from_address</code></td><td>Dirección de correo electrónico desde donde se enviará una notificación si se produce un error del sistema. La dirección de correo electrónico debe tener una sintaxis válida (por ejemplo, ITalerts@bigco.com o noreply@mycompany), pero no tiene por qué ser una cuenta de correo electrónico real en Tableau Server. (Sin embargo, es posible que algunos servidores SMTP exijan una cuenta de correo electrónico real).<p class="note"><strong>Nota:</strong> Puede anular la dirección de correo electrónico aplicable a todo el sistema por sitio individual. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/sites.htm" class="xref">¿Qué es un sitio?</a>.</p><p>Ejemplo:</p><p><code>"svcmonitor.notification.smtp.from_address": "donot-reply@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.target_addresses</code></td><td>Dirección de correo electrónico en la que recibir notificaciones. Si las notificaciones de correo electrónico están habilitadas, deberá incluir al menos una dirección. Separe las diferentes direcciones con una coma.<p>Ejemplo:</p><p><code>"svcmonitor.notification.smtp.target_addresses": "iluvdata@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.canonical_url</code></td><td>URL de Tableau Server. Escriba <code>http://</code> o <code> https://</code>, seguido del nombre o la dirección IP de Tableau Server. Se usa en el pie de página de los correos electrónicos de suscripción.<p>Ejemplo:</p><p><code>"svcmonitor.notification.smtp.canonical_url": "http://myserver.example.com"</code></p></td></tr></tbody></table>

### Cifrados TLS

Esta es una lista de cifrados TLS compatibles con el JDK que se incluye con Tableau Server. En esta versión de Tableau Server, todos estos cifrados están habilitados de forma predeterminada. Puede especificar una lista personalizada de cifrados para su configuración SMTP introduciendo una lista separada con espacios en blanco con la opción, `svcmonitor.notification.smtp.ssl_ciphers`, tal y como se describe en la tabla anterior.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>TLS_RSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_RSA_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256</td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA256</p></td><td>TLS_DHE_RSA_WITH_AES_256_CBC_SHA256</td></tr><tr><td><p>TLS_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_EMPTY_RENEGOTIATION_INFO_SCSV</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_256_CBC_SHA</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_RSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256</td><td>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA</td></tr><tr><td>TLS_DHE_RSA_WITH_AES_128_GCM_SHA256</td><td><p>TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td>TLS_RSA_WITH_AES_128_CBC_SHA</td><td>TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384</td></tr><tr><td>TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384</td><td>TLS_AES_256_GCM_SHA384</td></tr><tr><td>TLS_AES_128_GCM_SHA256</td><td>&nbsp;</td></tr></tbody></table>

## Otros artículos de esta sección