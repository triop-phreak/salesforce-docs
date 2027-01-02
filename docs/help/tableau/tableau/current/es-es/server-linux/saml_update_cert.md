---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39ce20cf3f241a10d172e897a0af5b32125a3c50fb68196104c7e24323e53e16
title: Actualizar certificado SAML
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/saml_update_cert.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/saml_update_cert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcba20eda1ea61749ac0918e4a3602bf10befd62cd9472c9f4daf08f59e96b87
description: Update the SAML certificate in Tableau Server for server-wide or site-specific SAML.
---
[Saltar al contenido principal](#main-content)

# Actualizar certificado SAML

Una vez configurada la autenticación SAML, puede que tenga que actualizar periódicamente el certificado. En algunos casos, es posible que necesite cambiar el certificado debido a cambios operativos en su entorno de TI. En cualquier caso, debe usar TSM o la página Autenticación del sitio para actualizar el certificado SAML que ya se ha configurado.

A continuación se indican los pasos para actualizar el certificado y los archivos de claves para implementaciones SAML en todo el servidor y específicas del sitio.

## Actualizar certificado para SAML en todo el servidor

Para cambiar o actualizar el certificado (y el archivo de clave correspondiente si es necesario) para SAML en todo el servidor, siga los pasos que se indican a continuación:

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/sign_in_tsm.htm).
2. Detenga Tableau Server.
    
    Puede hacerlo desde la interfaz de usuario web de TSM, haciendo clic en Tableau Server se está ejecutando y seleccionando Detener Tableau Server, o desde la línea de comandos, mediante el comando `[tsm stop](https://help.tableau.com/current/server-linux/es-es/cli_stop_tsm.htm)`.
3. En la pestaña Configuración, seleccione Acceso e identidad de los usuarios y, luego, la pestaña Método de autenticación.
    
    ![Configuración de autenticación de usuario de Tableau Services Manager](/tableau/current/es-es/server-linux/es-es/Img/tsm-ui-user-auth.png "Imagen")
4. En Método de autenticación, seleccione SAML.
5. Complete del paso 1 al paso 4 de la GUI para actualizar el archivo de certificado SAML e intercambiar metadatos entre Tableau Server y su IdP.
    
    ![Cuadro de configuración de SAML.](/tableau/current/es-es/server-linux/es-es/Img/saml_config.png)
6. Haga clic en Guardar cambios pendientes cuando haya introducido dicha información.
7. Haga clic en Cambios pendientes, en la parte superior de la página:
    
    ![Barra de herramientas de Tableau Server Manager que indica que hay cambios pendientes.](/tableau/current/es-es/server-linux/es-es/Img/tsm-ui-pending-changes-btn.png)
8. Haga clic en Aplicar cambios y reiniciar.

Después de cambiar el certificado, debe ejecutar `tsm pending-changes apply` para reiniciar los servicios de Tableau Server. También recomendamos reiniciar cualquier otro servicio en el equipo que utilice el certificado SAML. Si va a cambiar un certificado raíz en el sistema operativo, debe reiniciar el equipo.

## Actualizar certificado para SAML específico del sitio

Tableau proporciona el certificado utilizado para los metadatos del sitio de Tableau y no se puede configurar. Para actualizar el certificado para SAML específico del sitio, debe cargar un nuevo certificado en su IdP y volver a intercambiar los metadatos con Tableau Server.

1. Inicie sesión en el sitio como servidor o administrador de sitio y seleccione Configuración > Autenticación.
2. En Tipos de autenticación, seleccione Editar conexión para expandir.
3. Abra una nueva pestaña o ventana e inicie sesión en la cuenta de IdP.
4. Utilice las instrucciones proporcionadas por la documentación del IdP para cargar un nuevo certificado SAML.
5. Descargue el nuevo archivo de metadatos XML que se proporcionará a Tableau Server.
6. Vuelva a la página Autenticación en Tableau Server y, en el paso 4 de la UI, importe el archivo de metadatos que descargó desde el IdP.
7. Haga clic en el botón Aplicar.