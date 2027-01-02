---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f042b13a21154680f1089f67e5e959da29d49e1d377b814abac15e8f01c39d9
title: Configurar SAML con AD FS
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/saml_config_adfs.md
canonical_url: https://help.tableau.com/current/online/es-es/saml_config_adfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f9b1eb963f7c6fd704354f5137b40e816b7a4d7e7ed0566c4c6dfd88d4db524
description: Configure AD FS as a SAML identity provider for Tableau Cloud or TCM.
---
[Saltar al contenido principal](#main-content)

# Configurar SAML con AD FS

Puede configurar Servicios de federación de Active Directory (AD FS) como proveedor de identidad de SAML y añadir Tableau Cloud o Tableau Cloud Manager (TCM) a sus aplicaciones de inicio de sesión único compatibles.Al integrar AD FS con SAML y Tableau Cloud o TCM, los usuarios pueden iniciar sesión en Tableau Cloud o TCM con sus credenciales de red habituales.

**Notas:** 

- Estos pasos se refieren a una aplicación de terceros y están sujetos a cambios sin nuestro conocimiento. Si los pasos descritos aquí no coinciden con las pantallas que ve en la cuenta del IdP, puede usar los [pasos de configuración de SAML](https://help.tableau.com/current/online/es-es/saml_config_site.htm#SAML), los genéricos y la documentación del IdP.
- A partir de febrero de 2022, la autenticación multifactor (MFA) a través de su proveedor de identidad (IdP) de SSO SAML es un requisito de Tableau.
- Los pasos de configuración en el IdP pueden estar en un orden diferente al que ve en Tableau.

## Requisitos previos

Antes de configurar Tableau Cloud o TCM y SAML con AD FS, su entorno debe tener lo siguiente:

- Un servidor que ejecuta Microsoft Windows Server 2008 R2 (o posterior) con AD FS 2.0 (o posterior) y IIS instalado.
- Le recomendamos que proteja el servidor de AD FS (por ejemplo, con un proxy inverso). Cuando el servidor de AD FS es accesible desde fuera del firewall, Tableau puede redirigir a los usuarios a la página de inicio de sesión hospedada por AD FS.
- Para Tableau Cloud, una cuenta de administrador de sitio que usa la autenticación de Tableau con MFA. Si el inicio de sesión único de SAML produce errores, podrá seguir iniciando sesión en Tableau Cloud como administrador de sitio.
- Para TCM, una cuenta de administrador de nube que usa la autenticación de Tableau con MFA. Si el inicio de sesión único de SAML produce errores, podrá seguir iniciando sesión en TCM.

## Paso 1: Comenzar

En Tableau Cloud, haga lo siguiente:

1. Inicie sesión en Tableau Cloud como administrador de sitio y seleccione Configuración > Autenticación.
2. En la pestaña Autenticación, haga clic en el botón Nueva configuración, seleccione SAML desde el menú desplegable Autenticación y luego escriba un nombre para la configuración.
    
    ![Captura de la configuración de autenticación del sitio de Tableau Cloud (nueva página de configuración)](/tableau/current/es-es/online/es-es/Img/saml_config_site3.png)
    
    **Nota:** Las configuraciones creadas antes de enero de 2025 (Tableau 2024.3) no se pueden cambiar de nombre.

Como alternativa, en TCM haga lo siguiente:

1. Inicie sesión en TCM como administrador de nube y seleccione Configuración > Autenticación.
2. Seleccione el Habilitar un método de autenticación adicional y seleccione SAML desde el menú desplegable Autenticación.
3. Haga clic en la flecha desplegable Configuración (requerida).

En AD FS, haga lo siguiente:

El siguiente procedimiento exporta metadatos de AD FS que importará en Tableau Cloud o TCM.También deberá asegurarse de que los metadatos estén configurados y codificados correctamente para Tableau y comprobar otros requisitos de AD FS relativos a su configuración de SAML.

1. Exporte los metadatos de federación de AD FS a un archivo XML y, a continuación, descargue el archivo desde **https://_<adfs server name>_/federationmetadata/2007-06/FederationMetadata.xml**.
2. Abra el archivo de metadatos en un editor de texto como Sublime Text o Notepad++, y compruebe que está correctamente codificado como UTF-8 sin BOM.
    
    Si el archivo muestra algún otro tipo de codificación, guárdelo en el editor de texto con la codificación correcta.
3. Compruebe que AD FS utiliza la autenticación basada en formularios.Los inicios de sesión se efectúan en una ventana del navegador, por lo que necesita configurar AD FS para que use de forma predeterminada este tipo de autenticación.
    
    Edite **c:\\inetpub\\adfs\\ls\\web.config**, busque la categoría**,** y desplace la línea de modo que aparezca la primera en la lista.Guarde el archivo para que IIS pueda volver a cargarlo automáticamente.
    
    **Nota:** Si no ve el archivo **c:\\inetpub\\adfs\\ls\\web.config**, quiere decir que IIS no está instalado ni configurado en el servidor AD FS.
4. Configure otro identificador de usuario de confianza de AD FS.Esto permite al sistema usar una solución alternativa para posibles problemas de AD FS relacionados con el cierre de sesión de SAML.
    
    Aplique una de las siguientes opciones:
    
    Windows Server 2008 R2:
    
    1. En **AD FS 2.0**, haga clic con el botón derecho en el usuario de confianza que creó para Tableau Cloud o TCM antes y, luego, haga clic en **Propiedades**.
    2. En la pestaña **Identificadores**, en el cuadro **Identificador de usuario de confianza**, especifique **https://<tableauservername>/public/sp/metadata** y, a continuación, haga clic en **Agregar**.
    
    Windows Server 2012 R2:
    
    1. En **Administración de AD FS**, en la lista **Relaciones de confianza para usuario autenticado**, haga clic con el botón derecho en el usuario de confianza que creó para Tableau Cloud o TCM antes y, luego, haga clic en **Propiedades**.
    2. En la pestaña **Identificadores**, en el cuadro **Identificador de usuario de confianza**, especifique **https://<tableauservername/public/sp/metadata** y, a continuación, haga clic en **Agregar**.

## Paso 2: Configurar SAML en Tableau Cloud o TCM

Complete el siguiente procedimiento después de guardar el archivo de metadatos SAML de AD FS, como se describe en la sección anterior.

**Para Tableau Cloud**

1. De regreso en Tableau Cloud, en la página Nueva configuración, en 2.Cargue metadatos en Tableau, haga clic en Seleccionar un archivo y vaya hasta el archivo de metadatos SAML (FederationMetadata.xml) que exportó desde AD FS.Esto llena automáticamente los valores ID de entidad de proveedor de identidad y URL del servicio SSO.
2. Omita el paso 3.Mapear atributos porque creará una regla de reclamación en AD FS para que coincida con los nombres de atributos que Tableau Cloud espera en la sección siguiente.
3. En el paso 4.Seleccionar valores predeterminados para insertar vistas, seleccione la experiencia que desea habilitar cuando los usuarios acceden al contenido insertado.
4. Haga clic en el botón Guardar y continuar.
5. En el paso 5.Obtener metadatos de Tableau Cloud, haga clic en el botón Exportar metadatos y guarde el archivo de metadatos de Tableau en el equipo.
    
    De forma predeterminada, este archivo se denomina **saml\_sp\_metadata.xml**.

**Para TCM**

1. En TCM, en la página Autenticación, en 2.Cargue metadatos en Tableau, haga clic en Seleccionar un archivo y vaya hasta el archivo de metadatos SAML (FederationMetadata.xml) que exportó desde AD FS.Esto llena automáticamente los valores ID de entidad de proveedor de identidad y URL del servicio SSO.
2. Omita el paso 3.Mapear atributos porque creará una regla de reclamación en AD FS para que coincida con los nombres de atributos que TCM espera en la sección siguiente.
3. Haga clic en el botón Guardar y continuar.
4. En el paso 4.Obtener metadatos de Tableau Cloud, haga clic en el botón Exportar metadatos y guarde el archivo de metadatos de Tableau en el equipo.
    
    De forma predeterminada, este archivo se denomina **saml\_sp\_metadata.xml**.

## Paso 3: Configurar la aplicación Tableau Cloud en su IdP

La configuración de AD FS para aceptar solicitudes de inicio de sesión de Tableau Cloud o TCM es un proceso que consta de varios pasos y que comienza con la importación del archivo de metadatos TCM de Tableau Cloud o TCM a AD FS.

1. Realice una de las siguientes acciones para abrir el **Asistente para agregar relación de confianza para usuario autenticado**:

Windows Server 2008 R2:

1. Seleccione **Menú Inicio** \> **Herramientas administrativas** > **AD FS 2.0**.
2. En **AD FS 2.0**, en **Relaciones de confianza**, haga clic con el botón derecho en la carpeta **Relaciones de confianza para usuario autenticado** y, a continuación, haga clic en **Agregar relación de confianza para usuario autenticado**.

Windows Server 2012 R2:

1. Abra **Server Manager** y, a continuación, en el menú **Herramientas**, haga clic en **Administración de AD FS**.
2. En **Administración de AD FS**, en el menú **Acción**, haga clic en **Agregar relación de confianza para usuario autenticado**.

6. En el **Asistente para agregar relación de confianza para usuario autenticado**, haga clic en **Inicio**.
7. En la página **Seleccionar fuente de datos**, seleccione **Importar datos sobre el usuario de confianza de un archivo** y, a continuación, haga clic en **Buscar** para ubicar su archivo de metadatos de Tableau Cloud o TCM.
    
    De forma predeterminada, este archivo se denomina **saml\_sp\_metadata.xml**.
8. Haga clic en **Siguiente** y, en la página **Especificar nombre visible**, escriba un nombre y una descripción para la relación de confianza del usuario autenticado en los recuadros **Nombre visible** y **Notas**.
9. Haga clic en Siguiente para omitir la página **Configurar la autenticación multifactor ahora**.
10. Haga clic en Siguiente para omitir la página **Elegir reglas de autorización de emisión**.
11. Haga clic en Siguiente para omitir la página **Listo para agregar relación de confianza**.
12. En la página **Terminar**, seleccione la casilla de verificación **Abrir el cuadro de diálogo Editar reglas de notificación para esta relación de confianza para usuario autenticado cuando se cierre el asistente** y, a continuación, haga clic en **Cerrar**.

A continuación trabajará en el cuadro de diálogo **Editar reglas de notificación** para añadir una regla que garantice que las aserciones enviadas por AD FS coincidan con las aserciones que espera recibir Tableau Cloud o TCM.Como mínimo, Tableau Cloud o TCM necesita un nombre de usuario (en formato de dirección de correo electrónico).Sin embargo, el hecho de incluir el nombre y los apellidos aparte del correo electrónico garantizará que los nombres de usuario que se muestren en Tableau Cloud o TCM coincidan con los de la cuenta de AD.

1. En el cuadro de diálogo Editar reglas de notificación, haga clic en **Añadir regla**.
2. En la página **Elegir tipo de regla**, en **Plantilla de regla de notificación**, seleccione **Enviar atributos LDAP como notificaciones** y, a continuación, haga clic en **Siguiente**.
3. En la página **Configurar regla de notificación**, en **Nombre de la regla de notificación**, introduzca un nombre que sea significativo para la regla.
4. En la lista desplegable **Almacén de atributos**, seleccione **Active Directory**, complete la asignación tal y como se muestra más abajo y, a continuación, haga clic en **Terminar**.

Para completar la asignación es necesario que los nombres coincidan exactamente (distinguiendo mayúsculas de minúsculas), por lo que es importante que compruebe lo que ha escrito.La tabla aquí muestra atributos comunes y asignaciones de reclamaciones.Verifique los atributos con su configuración específica de Active Directory.

**Nota:** Tableau Cloud o TCM requiere el atributo **NameID** en la respuesta SAML.Puede proporcionar otros atributos para asignar nombres de usuario en Tableau Cloud o TCM, pero el mensaje de respuesta debe incluir el atributo **NameID.**

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Atributo LDAP</th><th>Tipo de notificación de salida</th></tr><tr><td><p>Según la versión de AD FS:</p><p>Nombre-Principal-Usuario<br><i>o</i><br>Correos electrónicos</p></td><td><p>&nbsp;</p><p>CorreoElectrónico<br><i>o</i><br>Dirección de correo electrónico<br></p></td></tr><tr><td>Nombre-Especificado</td><td>Nombre</td></tr><tr><td>Apellido</td><td>Apellido</td></tr></tbody></table>

Si está ejecutando AD FS 2016 o una versión posterior, debe añadir una regla para pasar por todos los valores de las reclamaciones.Si está ejecutando una versión anterior de AD FS, pase al siguiente procedimiento para exportar metadatos de AD FS.

1. Haga clic en **Añadir regla**.
2. En el **modelo Regla de reclamación** seleccione **Pasar por o Filtrar una reclamación recibida.**
3. En **Nombre de regla de reclamación**, introduzca Windows.
4. En la ventana emergente **Editar regla - Windows**:
    - En **Tipo de reclamación entrante**, seleccione **Nombre de cuenta de Windows**.
    - Seleccione **Pasar por todos los valores de la reclamación**.
    - Haga clic en **Aceptar**.

En Tableau Cloud, haga lo siguiente:

1. Vuelva a Tableau Cloud y, en la página Nueva configuración, en el paso 2.Mapear atributos, complete los valores de reclamación de AD FS en Tableau Cloud.
2. Haga clic en el botón Guardar y continuar.

Como alternativa, en TCM haga lo siguiente:

1. Vuelva a TCM, en la página Autenticación, en 3.Mapear atributos, complete los valores de reclamación de AD FS en TCM.
2. Haga clic en el botón Guardar y continuar.

## Paso 4: Probar la configuración de SAML en Tableau Cloud o TCM

1. En Tableau Cloud o TCM, agregue un usuario de muestra tanto a FS como a Tableau Cloud o TCM para probar la configuración de SAML.
    
    - Para agregar usuarios en Tableau Cloud, consulte el tema [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm).
    - Para agregar usuarios en TCM, consulte el tema [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).

## Paso 3.Configurar la aplicación Tableau Cloud en su IdP

La configuración de AD FS para aceptar solicitudes de inicio de sesión de Tableau Cloud es un proceso que consta de varios pasos y que comienza con la importación del archivo de metadatos XML de Tableau Cloud a AD FS.

1. Realice una de las siguientes acciones para abrir el **Asistente para agregar relación de confianza para usuario autenticado**:

Windows Server 2008 R2:

1. Seleccione **Menú Inicio** \> **Herramientas administrativas** > **AD FS 2.0**.
2. En **AD FS 2.0**, en **Relaciones de confianza**, haga clic con el botón derecho en la carpeta **Relaciones de confianza para usuario autenticado** y, a continuación, haga clic en **Agregar relación de confianza para usuario autenticado**.

Windows Server 2012 R2:

1. Abra **Server Manager** y, a continuación, en el menú **Herramientas**, haga clic en **Administración de AD FS**.
2. En **Administración de AD FS**, en el menú **Acción**, haga clic en **Agregar relación de confianza para usuario autenticado**.

6. En el **Asistente para agregar relación de confianza para usuario autenticado**, haga clic en **Inicio**.
7. En la página **Seleccionar fuente de datos**, seleccione **Importar datos sobre el usuario de confianza de un archivo** y, a continuación, haga clic en **Buscar** para ubicar su archivo de metadatos de Tableau Cloud.
    
    De forma predeterminada, este archivo se denomina **saml\_sp\_metadata.xml**.
8. Haga clic en **Siguiente** y, en la página **Especificar nombre visible**, escriba un nombre y una descripción para la relación de confianza del usuario autenticado en los recuadros **Nombre visible** y **Notas**.
9. Haga clic en Siguiente para omitir la página **Configurar la autenticación multifactor ahora**.
10. Haga clic en Siguiente para omitir la página **Elegir reglas de autorización de emisión**.
11. Haga clic en Siguiente para omitir la página **Listo para agregar relación de confianza**.
12. En la página **Terminar**, seleccione la casilla de verificación **Abrir el cuadro de diálogo Editar reglas de notificación para esta relación de confianza para usuario autenticado cuando se cierre el asistente** y, a continuación, haga clic en **Cerrar**.

A continuación trabajará en el cuadro de diálogo **Editar reglas de notificación** para añadir una regla que garantice que las aserciones enviadas por AD FS coincidan con las aserciones que espera recibir Tableau Cloud.Como mínimo, Tableau Cloud necesita un número de usuario (en formato de dirección de correo electrónico).Sin embargo, el hecho de incluir el nombre y los apellidos aparte del correo electrónico garantizará que los nombres de usuario que se muestren en Tableau Cloud coincidan con los de la cuenta de AD.

1. En el cuadro de diálogo Editar reglas de notificación, haga clic en **Añadir regla**.
2. En la página **Elegir tipo de regla**, en **Plantilla de regla de notificación**, seleccione **Enviar atributos LDAP como notificaciones** y, a continuación, haga clic en **Siguiente**.
3. En la página **Configurar regla de notificación**, en **Nombre de la regla de notificación**, introduzca un nombre que sea significativo para la regla.
4. En la lista desplegable **Almacén de atributos**, seleccione **Active Directory**, complete la asignación tal y como se muestra más abajo y, a continuación, haga clic en **Terminar**.

Para completar la asignación es necesario que los nombres coincidan exactamente (distinguiendo mayúsculas de minúsculas), por lo que es importante que compruebe lo que ha escrito.La tabla aquí muestra atributos comunes y asignaciones de reclamaciones.Verifique los atributos con su configuración específica de Active Directory.

**Nota:** Tableau Cloud requiere el atributo **NameID** en la respuesta SAML.Puede proporcionar otros atributos para asignar nombres de usuario en Tableau Cloud, pero el mensaje de respuesta debe incluir el atributo **NameID.**

<table class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Atributo LDAP</th><th>Tipo de notificación de salida</th></tr><tr><td><p>Según la versión de AD FS:</p><p>Nombre-Principal-Usuario<br><i>o</i><br>Correos electrónicos</p></td><td><p>&nbsp;</p><p>CorreoElectrónico<br><i>o</i><br>Dirección de correo electrónico<br></p></td></tr><tr><td>Nombre-Especificado</td><td>Nombre</td></tr><tr><td>Apellido</td><td>Apellido</td></tr></tbody></table>

Si está ejecutando AD FS 2016 o una versión posterior, debe añadir una regla para pasar por todos los valores de las reclamaciones.Si está ejecutando una versión anterior de AD FS, pase al siguiente procedimiento para exportar metadatos de AD FS.

1. Haga clic en **Añadir regla**.
2. En el **modelo Regla de reclamación** seleccione **Pasar por o Filtrar una reclamación recibida.**
3. En **Nombre de regla de reclamación**, introduzca Windows.
4. En la ventana emergente **Editar regla - Windows**:
    - En **Tipo de reclamación entrante**, seleccione **Nombre de cuenta de Windows**.
    - Seleccione **Pasar por todos los valores de la reclamación**.
    - Haga clic en **Aceptar**.

En Tableau Cloud, haga lo siguiente:

1. Vuelva a Tableau Cloud y, en la página Nueva configuración, en el paso 2.Mapear atributos, complete los valores de reclamación de AD FS en Tableau Cloud.
2. Haga clic en el botón Guardar y continuar.

## Paso 4: Probar la configuración de SAML en Tableau Cloud

1. En Tableau Cloud, agregue un usuario de muestra tanto a ADFS como a Tableau Cloud para probar la configuración de SAML.Para agregar usuarios en Tableau Cloud, consulte el tema [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm).
2. Regrese a la página Nueva configuración, en 7.Probar la configuración haciendo clic en el botón Probar configuración.

Le recomendamos que pruebe la configuración de SAML para evitar escenarios de bloqueo. Probar la conexión ayuda a asegurarse de haber configurado SAML correctamente antes de cambiar el tipo de autenticación de sus usuarios a SAML. Para probar la configuración correctamente, asegúrese de que haya al menos un usuario con el que pueda iniciar sesión y que ya esté aprovisionado en el IdP y agregado a su Tableau Cloud o TCM con el tipo de autenticación SAML configurado.

## Paso 5: agregar usuarios adicionales al sitio de Tableau Cloud habilitado para SAML

Siga estos pasos para agregar usuarios adicionales a la vista.Los pasos descritos en esta sección se realizan en la página Usuarios de Tableau Cloud.

1. Después de completar los pasos anteriores, desde el panel izquierdo, navegue hasta la página Usuarios.
2. Siga el procedimiento descrito en el tema [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm).Alternativamente, puede agregar usuarios usando un archivo .csv siguiendo el procedimiento descrito en [Importar usuarios](https://help.tableau.com/current/online/es-es/users_import.htm).

Le recomendamos que pruebe la configuración de SAML para evitar escenarios de bloqueo. Probar la conexión ayuda a asegurarse de haber configurado SAML correctamente antes de cambiar el tipo de autenticación de sus usuarios a SAML. Para probar la configuración correctamente, asegúrese de que haya al menos un usuario con el que pueda iniciar sesión y que ya esté aprovisionado en el IdP y agregado a su Tableau Cloud o TCM con el tipo de autenticación SAML configurado.

## Paso 5: agregar usuarios adicionales al sitio de Tableau Cloud o TCM habilitado para SAML

Siga estos pasos para agregar usuarios adicionales a la vista.Los pasos descritos en esta sección se realizan en la página Usuarios de Tableau Cloud o TCM.

1. Después de completar los pasos anteriores, desde el panel izquierdo, navegue hasta la página Usuarios.
2. Siga el procedimiento descrito en uno de los siguientes temas:
    
    - Para Tableau Cloud, consulte [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm)Alternativamente, puede agregar usuarios usando un archivo .csv siguiendo el procedimiento descrito en [Importar usuarios](https://help.tableau.com/current/online/es-es/users_import.htm).
    - Para TCM, consulte [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).Alternativamente, puede agregar usuarios usando un archivo .csv siguiendo el procedimiento descrito en [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm##bulk-import-users) del mismo tema.

## Requisitos adicionales y sugerencias para la compatibilidad de SAML con AD FS

- Una vez configurada la integración de SAML entre AD FS y Tableau Cloud o TCM, deberá actualizar Tableau para que queden reflejados los cambios de usuario concretos que haga en Active Directory.(por ejemplo, añadir o eliminar usuarios).
    
    Puede añadir usuarios de forma automática o manual:
    
    - **Para añadir usuarios automáticamente:** cree un script (con PowerShell, Python o un archivo por lotes) para enviar los cambios de AD a Tableau Cloud o TCM.El script puede utilizar [tabcmd](https://help.tableau.com/current/online/es-es/tabcmd_cmd.htm) o la [API de REST de Tableau](https://help.tableau.com/current/online/es-es/dev_resources.htm) para interactuar con Tableau Cloud.El script puede utilizar la [API de REST de Tableau](https://help.tableau.com/current/online/es-es/dev_resources.htm) para interactuar con TCM.
    - **Para añadir usuarios manualmente:** inicie sesión en la interfaz de usuario web de Tableau Cloud o TCM, vaya a la página Usuarios, haga clic en Añadir usuarios y, después, escriba los nombres de usuario o bien cargue un archivo CSV que contenga la información de dichos usuarios.
    
    **Nota:** Si quiere eliminar un usuario, pero quiere conservar sus recursos de contenido, modifique la propiedad del contenido antes de eliminar el usuario.Si elimina un usuario, también se eliminará el contenido que tenga.
- En Tableau Cloud o TCM, el nombre de un usuario es su identificador único.Tal y como se describe en los pasos de configuración de AD FS para aceptar solicitudes de inicio de sesión de Tableau Cloud o TCM, los nombres de usuario de Tableau Cloud o TCM deben coincidir con el nombre de usuario de almacenado en AD.
- En [Paso 3: Configurar la aplicación Tableau Cloud en su IdP](#idp) ha añadido una regla de notificación en AD FS para que los atributos de nombre, apellidos y nombre de usuario de coincidan entre AD FS y Tableau Cloud.Como alternativa, puede seguir el paso **3.Mapear atributos** en Tableau Cloud para hacer lo mismo.