---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4c9a896339865f6876f1aacafca4ff65cd2df135f16b0f9bcb3e3676d643ade
title: "Actualización de Server: Recopilar detalles de configuración"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server-upgrade-prepare-gather-config.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server-upgrade-prepare-gather-config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8bb6502a534aa8bd437b393f29fda7574624ef70516b37d8742f42a73da70ff0
description: Gather configuration details before a Tableau Server upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de Server: Recopilar detalles de configuración

Si está ejecutando una actualización en contexto (no va a actualizar hardware como parte de la actualización), se conservan casi todos los datos de configuración. Estrictamente hablando, usted no necesita reunir toda la información de configuración en este caso. Sin embargo, se recomienda recopilar la información como se detalla en este tema. En el peor caso posible, si se produce un error en la actualización, tendrá un registro de toda la información de configuración en caso de que necesite restaurarla. En cualquier caso, puede utilizar los detalles de configuración que recopile para verificar la actualización cuando se complete.

## Tomar capturas de pantalla

Una forma relativamente rápida de recopilar los conceptos básicos de la configuración es tomar capturas de pantalla de las páginas de la interfaz web de TSM y el área de administración de Tableau Server.

Haga clic en todas las páginas visibles y tome capturas de pantalla:

- [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm)
- [Iniciar sesión en el área de administración de Tableau Server](https://help.tableau.com/current/server-linux/es-es/sign_in_server_admin.htm)

## Registrar los recuentos de objetos

Cuando se encuentra en el área de administración de Tableau Server, cuente y registre lo siguiente en cada sitio:

- Proyectos, libros de trabajo, vistas, fuentes de datos
- Usuarios y grupos

## Registrar la configuración del firewall

Si ha configurado un firewall local para Tableau Server en Linux, es una buena idea copiar la configuración de los registros.

La documentación de instalación describe cómo usar [Firewalld](http://www.firewalld.org/) para configurar el firewall en implementaciones de uno o varios nodos de Tableau Server que se ejecutan en distribuciones RHEL/CentOS. Consulte [Configurar el firewall local](https://help.tableau.com/current/server-linux/es-es/config_firewall_linux.htm).

Ejecute el siguiente comando para recuperar la configuración del firewall:

sudo firewall-cmd --list-all

## Comprobar la expiración del certificado del controlador TSM

Verifique que el certificado del controlador TSM siga siendo válido.

Para verificar la fecha de vencimiento del certificado SSL del Controlador TSM:

1. Abra una sesión de terminal.
2. Escriba los siguientes comandos para mostrar las fechas en las que el certificado es válido:
    
    openssl s\_client -connect <tsm\_servername>:8850
    
    echo | openssl s\_client -connect <tsm\_servername>:8850 2>/dev/null | openssl x509 -noout -dates
3. Si el certificado ha expirado, [abra un caso](https://www.tableau.com/es-es/support/case) con nuestro equipo de soporte para que puedan ayudarle.

## Recopilar los archivos de activos

Muchos de los archivos auxiliares (certificados, metadatos de IdP, logotipos, etc.) que cargue en Tableau Server no son accesibles desde TSM después de cargarlos. En concreto, los archivos cargados y administrados por el servicio de archivos de cliente se renombran y ofuscan antes de distribuirse a través de la implementación. Este proceso también parametriza los atributos de archivo que requieren los servicios de Tableau. Como resultado, los archivos no se asignan a una sola ubicación de archivo en el sistema de archivos para los siguientes archivos. Si ha cargado alguno de los siguientes archivos, asegúrese de que las copias de ellos se guarden fuera del equipo que ejecuta Tableau Server:

- Archivo de certificado SAML
- Archivo de clave SAML
- Archivo de metadatos IdP de SAML
- OpenID.static.file
- Archivo Kerberos.keytab
- Archivo keytab LDAP Kerberos
- Archivo de configuración LDAP Kerberos
- Archivo de certificado Mutual SSL
- Archivo de revocación Mutual SSL
- Archivo de logotipo de cabecera de personalización
- Archivo de logotipo de inicio de sesión de personalización
- Archivo de logotipo compacto de personalización

## Recopilar información sobre la configuración personalizada

Parte de la información de configuración no se muestra en las páginas web de TSM o Tableau Server. En esta sección se incluyen los detalles de configuración que puede que deba recopilar en función de cómo haya personalizado la implementación de Tableau.

### SMTP seguro

Si ha configurado TLS para Tableau Server, deberá registrar las configuraciones relacionadas con TLS, que no se incluyen en la configuración del servidor de correo electrónico de la interfaz de usuario web de TSM.

Para recopilar las configuraciones relacionadas con TLS, debe ejecutar `tsm configuration get` con los siguientes valores de clave:

- `svcmonitor.notification.smtp.ssl_enabled`
- `svcmonitor.notification.smtp.ssl_required`
- `svcmonitor.notification.smtp.ssl_check_server_identity`
- `svcmonitor.notification.smtp.ssl_trust_all_hosts`
- `svcmonitor.notification.smtp.ssl_ciphers`
- `svcmonitor.notification.smtp.ssl_versions`

Por ejemplo, para recuperar la lista de cifrados configurados para TLS SMTP, ejecute el siguiente comando:

tsm configuration get -k svcmonitor.notification.smtp.ssl\_ciphers

Puede encontrar más información sobre cada una de las claves anteriores en la sección CLI de TSM de [Configurar la instalación de SMTP](https://help.tableau.com/current/server-linux/es-es/config_smtp.htm).

### Extensiones de análisis

Si ha configurado extensiones de análisis (anteriormente denominadas "servicios externos"), deberá registrar la información de configuración. La actualización a Tableau Server 2020.2 o posterior eliminará toda la configuración de esta funcionalidad.

Para recuperar la configuración de extensiones de análisis de las versiones 2019.1 a 2020.1 de Tableau Server, ejecute el siguiente comando:

tsm security vizql-extsvc-ssl list

Para recuperar la contraseña almacenada para la conexión de extensiones de análisis (si existe), ejecute el siguiente comando tsm:

tsm configuration get -k vizqlserver.rserve.password

También debe tener una copia del certificado para las extensiones de análisis si ha configurado SSL.

### Repositorio externo

Esto solo se aplica si utiliza la configuración del repositorio externo con Tableau Server. Si no está seguro de si esto se aplica a usted, consulte [Repositorio externo de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_external_repo.htm).

Si está utilizando un repositorio externo, es posible que deba realizar pasos adicionales al actualizar.

- **Sin cambio de versión**: si no hay cambio de versión en PostgreSQL, no se requieren acciones especiales.
- Cambio de **versión menor**: si hay un cambio de versión menor en PostgreSQL, debe actualizar su repositorio externo antes de actualizar Tableau Server. En la mayoría de los casos, existen métodos disponibles para hacerlo. El método que utilice depende de la ubicación de su repositorio y está más allá del ámbito de esta documentación.
- **Cambio de versión principal**: si hay un cambio de versión principal en PostgreSQL, debe seguir los pasos descritos en [Actualizar Tableau Server con repositorio externo para utilizar una nueva versión principal de PostgreSQL](https://help.tableau.com/current/server-linux/es-es/server_external_repo_upgrade_postgres.htm).
    
    Los pasos incluyen:
    
    1. Crear una nueva instancia de base de datos de PostgreSQL. Para obtener más información, consulte:
        - [Crear una instancia de base de datos PostgreSQL en AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_RDS.htm)
        - [Crear una instancia de PostgreSQL de Azure Database en Azure.](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_Azure.htm).
        - [Crear una instancia de PostgreSQL en Google Cloud](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_gcp.htm)
        - [Crear una base de datos de PostgreSQL como instalación independiente](https://help.tableau.com/current/server-linux/es-es/server_external_repo_configure_standalone.htm)
    2. Crear un archivo de configuración y descargue el archivo de certificado SSl para la nueva instancia que creó en el paso 1.
    
    Durante la actualización, deberá indicar a Tableau Server la nueva instancia mediante el archivo de configuración. El proceso de actualización migrará el contenido del repositorio externo actual a la nueva instancia. Para obtener más información, consulte [Actualizar Tableau Server con repositorio externo para utilizar una nueva versión principal de PostgreSQL](https://help.tableau.com/current/server-linux/es-es/server_external_repo_upgrade_postgres.htm).

### Almacén de archivos externo

No se requieren pasos, acciones ni configuraciones especiales al actualizar Tableau Server configurado con un almacén de archivos externo. Puede actualizar Tableau Server mediante el procedimiento normal.

### Personalización de puertos

Si ha cambiado el intervalo de puertos dinámicos o ha configurado puertos manualmente para Tableau Server, registre los cambios realizados.

Ejecute el comando siguiente:

tsm topology list-ports

Para obtener más información, consulte [Puertos de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/ports.htm).

Continuar con [Actualización de Server: Comprobar el estado de la licencia](https://help.tableau.com/current/server-linux/es-es/server-upgrade-prepare-verify-licensing.htm)