---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 269d681405ab4b2880f98f93dcd81787e0da47814423d726766001c5f6476115
title: Configurar Kerberos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d70d09201845a3d9557427518685161b37578ffc6bcbd6e033e2b8df0c8e1b31
description: Configure Tableau Server for Kerberos to provide single sign-on across your organization.
---
[Saltar al contenido principal](#main-content)

# Configurar Kerberos

Puede configurar Tableau Server para que use Kerberos. Esto le permite proporcionar una experiencia de inicio de sesión (SSO) en todas las aplicaciones de su organización. Antes de configurar Tableau Server para Kerberos, asegúrese de que su entorno cumple los [Requisitos de Kerberos](https://help.tableau.com/current/server-linux/es-es/kerberos_requ.htm).

**Nota:** La delegación restringida de Kerberos para SSO no se admite para Tableau Server. (La delegación restringida se admite para fuentes de datos.) Para obtener más información, consulte Inicio de sesión único (SSO) en [Requisitos de Kerberos](https://help.tableau.com/current/server-linux/es-es/kerberos_requ.htm).

Para configurar Kerberos, primero debe habilitarlo y, a continuación, especificar un archivo keytab para la autenticación de usuario. El archivo keytab que especifique debe estar configurado con el nombre del proveedor de servicios de Tableau Server para la autenticación de usuarios. Si está usando la autenticación de Kerberos para las fuentes de datos, esas credenciales se deben incluir en el archivo keytab único que especificará durante la configuración de Kerberos en Tableau Server.

Como parte de su plan de recuperación ante desastres, le recomendamos que mantenga una copia de seguridad del archivo keytab en una ubicación segura fuera de Tableau Server. El servicio de archivos de cliente almacenará y distribuirá el archivo keytab que agregue a Tableau Server a otros nodos. Sin embargo, el archivo no se almacena en un formato recuperable. Consulte el [Servicio de archivo de cliente de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_process_cfs.htm).

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm).
2. Haga clic en Acceso e identidad de los usuarios en la pestaña Configuración y, luego, en Método de autenticación.
3. En Método de autenticación, seleccione Kerberos en el menú desplegable.
4. En Kerberos, seleccione Habilitar Kerberos para el inicio de sesión único.
5. Para copiar el archivo keytab en el servidor, haga clic en Seleccionar archivo y, luego, acceda al archivo desde su equipo.
    
    ![Captura de pantalla de la configuración de Kerberos](/tableau/current/es-es/server-linux/es-es/Img/tsm-ui-kerberos.png)
6. Haga clic en Guardar cambios pendientes cuando haya introducido dicha información.
7. Haga clic en Cambios pendientes, en la parte superior de la página:
    
    ![Barra de herramientas de Tableau Server Manager que indica que hay cambios pendientes.](/tableau/current/es-es/server-linux/es-es/Img/tsm-ui-pending-changes-btn.png)
8. Haga clic en Aplicar cambios y reiniciar.

1. Copie el archivo keytab en el equipo que ejecuta Tableau Server y ejecute el comando siguiente para establecer los permisos en el archivo:
    
    `chmod 644 "/path/keytab_file"`
    
    Si ejecuta Tableau Server en una implementación de clúster distribuida, deberá distribuir manualmente el archivo keytab a cada nodo y, a continuación, establecer los permisos. Copie el archivo keytab en el mismo directorio en todos los nodos del clúster. Después de copiar el archivo keytab en todos los nodos y establecer los permisos en el archivo, ejecute los siguientes comandos de TSM en un nodo. La configuración se propagará a los demás nodos.
2. Escriba el siguiente comando para especificar la ubicación y el nombre del archivo keytab:
    
    `tsm authentication kerberos configure --keytab-file <path-to-keytab_file>`
3. Escriba el siguiente comando para habilitar Kerberos:
    
    `tsm authentication kerberos enable`
4. Ejecute `tsm pending-changes apply` para aplicar los cambios.
    
    Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).

## Confirmar su configuración de SSO

Una vez reiniciado Tableau Server, pruebe la configuración de Kerberos desde un navegador web de un equipo distinto escribiendo el nombre de Tableau Server en la ventana de la URL:

![Una ventana del navegador web en blanco muestra "http://tableau\_server" en la barra de direcciones.](/tableau/current/es-es/server-linux/es-es/Img/saml_browser.png)

Debería autenticarse automáticamente en Tableau Server.