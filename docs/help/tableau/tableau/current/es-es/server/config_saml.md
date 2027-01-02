---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb8481e7a9a90c545e250de8e64bdec7e728b6c6ea62a4923fd93df3eacc92c7
title: Configurar SAML en todo el servidor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/config_saml.md
canonical_url: https://help.tableau.com/current/server/es-es/config_saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 197c50ed1ba38975d83711920555a972cecd8abd482baad0405f823ad05c96a8
description: Configure server-wide SAML so all SSO users authenticate through one SAML identity provider.
---
[Saltar al contenido principal](#main-content)

# Configurar SAML en todo el servidor

Configure SAML en todo el servidor si quiere que todos los usuarios de inicio de sesión único (SSO) de Tableau Server se autentiquen con un único proveedor de identidades (IdP) de SAML o como el primer paso para configurar SAML de un sitio específico en un entorno multisitio.

Si ha configurado SAML en todo el servidor y está listo para configurar un sitio, consulte [Configurar SAML específico de un sitio](https://help.tableau.com/current/server/es-es/saml_site_specific.htm).

Los pasos de configuración de SAML indicados suponen lo siguiente:

- Está familiarizado con las opciones para configurar la autenticación SAML en Tableau Server, como se describe en el tema [SAML](https://help.tableau.com/current/server/es-es/saml.htm) (Descripción general de SAML).
- Ha comprobado que su entorno cumple los [Requisitos de SAML](https://help.tableau.com/current/server/es-es/saml_requ.htm) y dispone de los archivos de certificado SAML descritos en dichos requisitos.

## Antes de empezar

Como parte de su plan de recuperación ante desastres, le recomendamos que mantenga una copia de seguridad de los archivos de certificado e IdP en una ubicación segura fuera de Tableau Server. El servicio de archivos de cliente almacenará y distribuirá los archivos de activos SAML que cargue en Tableau Server a otros nodos. Sin embargo, estos archivos no se almacenan en un formato recuperable. Consulte el [Servicio de archivo de cliente de Tableau Server](https://help.tableau.com/current/server/es-es/server_process_cfs.htm).

**Nota:** si usa los mismos archivos de certificado para SSL, también tiene la opción de utilizar la ubicación del certificado existente para configurar SAML y añadir el archivo de metadatos del IdP a ese directorio cuando lo descargue más adelante en este procedimiento. Para obtener más información, consulte [Utilizar archivos de certificado y clave SSL para SAML](https://help.tableau.com/current/server/es-es/saml_requ.htm#Cert_Name) en los requisitos de SAML.

Si está ejecutando Tableau Server en un clúster, los certificados, claves y archivos de metadatos de SAML se distribuirán automáticamente entre los nodos cuando habilite SAML.

Este procedimiento requiere que cargue los certificados SAML en TSM para que se almacenen y distribuyan correctamente en la configuración del servidor. Los archivos SAML deben estar disponibles para el navegador del ordenador local en el que se está ejecutando la interfaz web de TSM en este procedimiento.

Si ha reunido y guardado los archivos SAML en Tableau Server como se recomendó en la sección anterior, ejecute la interfaz web de TSM desde el equipo de Tableau Server donde haya copiado los archivos.

Si está ejecutando la interfaz web de TSM desde otro equipo, deberá copiar todos los archivos SAML localmente antes de continuar. Al seguir el procedimiento que se describe a continuación, busque los archivos en el equipo local para cargarlos a TSM.

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).
2. En la pestaña Configuración, seleccione Acceso e identidad de los usuarios y, luego, la pestaña Método de autenticación.
    
    ![Configuración de autenticación de usuario de Tableau Services Manager](/tableau/current/es-es/server/es-es/Img/tsm-ui-user-auth.png "Imagen")
3. En Método de autenticación, seleccione SAML.
4. En la sección SAML que aparece, introduzca la siguiente configuración para completar el paso 1 en la interfaz (no seleccione la casilla de verificación para habilitar SAML para el servidor):
    
    - URL de retorno de Tableau Server: la URL a la que tendrán acceso los usuarios de Tableau Server, como https://tableau-server.
        
        No se puede usar https://localhost ni tampoco incluir barras finales en las direcciones URL (por ejemplo, http://tableau\_server/).
    - ID de entidad SAML: el ID de entidad que identifica exclusivamente a su instalación de Tableau Server para el IdP.
        
        Puede escribir su URL de Tableau Server aquí. Si tiene previsto habilitar el SAML específico para un sitio, esta URL también sirve como base para el ID único de cada sitio.
    - Archivos de certificados y claves SAML: Haga clic en Seleccionar archivo para cargar cada uno de estos archivos.
        
        Si utiliza un archivo de clave protegido mediante frase de contraseña PKCS#8, escríbala con la CLI de TSM:
        
        `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
        
        Tras proporcionar la información requerida en el paso 1 en la interfaz de usuario, aparece en la interfaz el botón Descargar archivo de metadatos XML del paso 2.
5. Active la casilla de verificación Permitir la autenticación SAML para el servidor encima del paso 1 en la interfaz de usuario.
6. Complete el resto de la configuración SAML.
    
    1. En los pasos 2 y 3, intercambie los metadatos entre Tableau Server y el IdP. (En este paso es donde es posible que deba revisar la documentación del IdP).
        
        Seleccione Descargar archivo de metadatos XML y especifique la ubicación del archivo.
        
        Si va a configurar SAML con AD FS, puede volver al [Paso 3: configurar AD FS para aceptar solicitudes de inicio de sesión de Tableau Server](https://help.tableau.com/current/server/es-es/saml_config_adfs_server.htm#step3-config-adfs) de "Configurar SAML con AD FS en Tableau Server".
        
        Para el resto de IdP, vaya a su cuenta de IdP para añadir Tableau Server a sus aplicaciones (como proveedor de servicio), y escriba los metadatos de Tableau que correspondan.
        
        Siga las instrucciones del sitio web o la documentación del IdP para descargar los metadatos del IdP. Guarde el archivo .xml en la misma ubicación que en la que se encuentran su certificado SAML y los archivos de clave. Por ejemplo:
        
        `C:\Program Files\Tableau\Tableau Server\SAML\idp-metadata.xml`
    2. Vuelva a la interfaz de usuario web de TSM. En el paso 4 en la interfaz, escriba la ruta al archivo de metadatos del IdP y, a continuación, haga clic en Seleccionar archivo.
        
        ![Captura de pantalla que destaca el área de la interfaz de usuario de TSM donde se cargan los metadatos del IdP de SAML](/tableau/current/es-es/server/es-es/Img/saml_config_upload_idp_metadata.png)
    3. En el paso 5: en algunos casos, puede que necesite cambiar los valores de aserción en la configuración de Tableau Server para que coincidan con los nombres de aserción transferidos por su IdP.
        
        Puede encontrar los nombres de aserción en la configuración SAML del IdP. Si se transfieren diferentes nombres de aserciones desde su IdP, tendrá que actualizar Tableau Server para usar el mismo valor de aserción.
        
        **Consejo:** las "aserciones" son un componente clave de SAML, y es posible que el concepto de mapeo de aserciones sea un poco complejo al principio. Puede que le sirva de ayuda ponerlo en un contexto de datos tabulares, en el que el nombre de la aserción (atributo) equivale a un encabezado de columna de la tabla. Se introduce el nombre del "encabezado" en lugar de un ejemplo de un valor que pueda aparecer en dicha columna.
    4. En el paso 6, seleccione las aplicaciones de Tableau para las que desea que los usuarios tengan una experiencia de inicio de sesión único.
        
        **Nota**: los dispositivos que ejecutan la versión 19.225.1731 o superior de la aplicación Tableau Mobile ignoran la opción para deshabilitar el acceso móvil. Para deshabilitar SAML en dispositivos que ejecuten estas versiones, debe deshabilitar SAML como opción de inicio de sesión de cliente en Tableau Server.
    5. Para el redireccionamiento de cierre de sesión SAML, si su IdP admite el cierre de sesión único (SLO), escriba la página a la cual desea redirigir a los usuarios cuando cierren sesión, relacionada con la ruta que escribió para la URL de retorno de Tableau Server.
    6. (Opcional) Para el Paso 7, haga lo siguiente:
        
        - Agregue un valor separado por comas para el atributo `AuthNContextClassRef`. Para obtener más información sobre cómo se utiliza este atributo, consulte [Requisitos y notas de compatibilidad con SAML](https://help.tableau.com/current/server/es-es/saml_requ.htm#compatibility).
        - Especifique un atributo de dominio si no envía el dominio como parte del nombre de usuario (es decir, `domain\username`). Para obtener más información, consulte [Ejecutar varios dominios](https://help.tableau.com/current/server/es-es/saml_requ.htm#multiple_domains).
    7. (Opcional) En el paso 8, seleccione la casilla de verificación Habilitar la captura de atributos de usuario durante la autenticación SAML. Para obtener más información sobre los atributos de usuario, consulte [Personalizar y controlar el acceso a los datos usando atributos de usuario](#user_attributes).
        
        ![](/tableau/current/es-es/server/es-es/Img/tsm_ui_saml_user_attributes.png)
7. Haga clic en Guardar cambios pendientes cuando haya introducido dicha información.
8. Haga clic en Cambios pendientes, en la parte superior de la página:
    
    ![Barra de herramientas de Tableau Server Manager que indica que hay cambios pendientes.](/tableau/current/es-es/server/es-es/Img/tsm-ui-pending-changes-btn.png)
9. Haga clic en Aplicar cambios y reiniciar.

### Antes de empezar

Antes de comenzar, haga lo siguiente:

- Vaya a su sitio web o aplicación del IdP y exporte el archivo XML de metadatos del IdP.
    
    Confirme que el XML de metadatos del IdP incluye un elemento SingleSignOnService, en el cual en enlace está establecido en `HTTP-POST`, como en el siguiente ejemplo:
    
    `<md:SingleSignOnService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/SSO.saml2"/>`

- Recopile los archivos de certificado y colóquelos en Tableau Server.
    
    En la carpeta de Tableau Server, cree una carpeta denominada SAML y coloque ahí copias de los archivos de certificado de SAML. Por ejemplo:
    
    `C:\Program Files\Tableau\Tableau Server\SAML`
    
    Esta es la ubicación recomendada, porque la cuenta de usuario que ejecuta Tableau Server tiene los permisos necesarios para acceder a esta carpeta.

### Paso 1: Configurar la URL de retorno y el ID de entidad SAML, y especificar los archivos de certificado y clave

1. Abra el shell de la línea de comandos y establezca la configuración de SAML para el servidor (reemplazando los valores de los marcadores de posición con su ruta de entorno y sus nombres de archivo).
    
    `tsm authentication saml configure --idp-entity-id https://tableau-server --idp-metadata "C:\Program Files\Tableau\Tableau Server\SAML\<metadata-file.xml>" --idp-return-url https://tableau-server --cert-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.crt>" --key-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.key>"`
    
    Para obtener más información, consulte `[tsm authentication saml configure](https://help.tableau.com/current/server/es-es/cli_authentication_tsm.htm#tsm-auth-saml-config)`.
2. Si usa una clave PKCS#8 que está protegida mediante una frase de contraseña, escriba la frase de contraseña de este modo:
    
    `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
3. Si SAML no está habilitado todavía en Tableau Server, por ejemplo, si es la primera vez que lo configura o lo había deshabilitado, habilítelo ahora:
    
    `tsm authentication saml enable`
4. Aplique los cambios:
    
    `tsm pending-changes apply`
    
    Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/es-es/cli_pending-changes.htm#pending-changes-apply).

### Paso 2: Generar los metadatos de Tableau Server y configurar el IdP

1. Ejecute el siguiente comando para generar el archivo de metadatos XML necesario para Tableau Server.
    
    `tsm authentication saml export-metadata -f <file-name.xml>`
    
    Puede especificar un nombre de archivo u omitir el parámetro `-f` para crear un archivo predeterminado con el nombre `samlmetadata.xml`.
2. En el sitio web de su IdP o en su aplicación:
    
    - Añada Tableau Server como proveedor de servicios.
        
        Consulte la documentación de su IdP para obtener información sobre cómo hacerlo. Como parte del proceso de configuración de Tableau Server como proveedor de servicios, tendrá que importar el archivo de metadatos de Tableau Server que generó con el comando `export-metadata`.
    - Confirme que su IdP usa username como el atributo con el que verificar a los usuarios.

### Paso 3: Hacer coincidir las afirmaciones

En algunos casos, es posible que tenga que cambiar los valores de aserción en la configuración de Tableau Server para que coincidan con los nombres de aserción que pasan por su IdP.

Puede encontrar los nombres de aserción en la configuración SAML del IdP. Si se transfieren diferentes nombres de aserciones desde su IdP, tendrá que actualizar Tableau Server para usar el mismo valor de aserción.

**Consejo:** las "aserciones" son un componente clave de SAML, y es posible que el concepto de mapeo de aserciones sea un poco complejo al principio. Puede que le sirva de ayuda ponerlo en un contexto de datos tabulares, en el que el nombre de la aserción (atributo) equivale a un encabezado de columna de la tabla. Se introduce el nombre del "encabezado" en lugar de un ejemplo de un valor que pueda aparecer en dicha columna.

En la tabla siguiente se muestran los valores de aserción predeterminados y la clave de configuración que almacena el valor.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 34%;"></colgroup><tbody><tr><th>Aserción</th><th>Valor predeterminado</th><th>Clave</th></tr><tr><td>Nombre de usuario</td><td><code>username</code></td><td><code>wgserver.saml.idpattribute.username</code></td></tr><tr><td>Nombre de visualización</td><td><code>displayName</code></td><td><p>Tableau no admite este tipo de atributo.</p></td></tr><tr><td>Correo electrónico</td><td><code>email</code></td><td><p>Tableau no admite este tipo de atributo.</p></td></tr><tr><td>Dominio</td><td>(no asignado de forma predeterminada)</td><td><code>wgserver.saml.idpattribute.domain</code></td></tr></tbody></table>

Para cambiar un valor dado, ejecute el comando `tsm configuration set` con el par clave:valor apropiado.

Por ejemplo, para establecer la aserción de `username` al valor `name`, ejecute los siguientes comandos:

`tsm configuration set -k wgserver.saml.idpattribute.username -v name`

`tsm pending-changes apply`

Alternativamente, puede utilizar el comando `[tsm authentication saml map-assertions](https://help.tableau.com/current/server/es-es/cli_authentication_tsm.htm#TSMmap_assertions)` para cambiar un valor dado.

Por ejemplo, para establecer la aserción de dominio en un valor llamado`domain` y especificar su valor como "example.myco.com", ejecute los siguientes comandos:

`tsm authentication saml map-assertions --domain example.myco.com`

`tsm pending-changes apply`

### Opcional: deshabilitar tipos de clientes para que no usen SAML

De forma predeterminada, tanto Tableau Desktop como la aplicación Tableau Mobile permiten la autenticación SAML.

Si su IdP no admite esta funcionalidad, puede deshabilitar el inicio de sesión SAML para los clientes de Tableau usando los siguientes comandos:

`tsm authentication saml configure --desktop-access disable`

`tsm authentication saml configure --mobile-access disable`

**Nota**: los dispositivos que ejecutan la versión 19.225.1731 o superior de la aplicación Tableau Mobile ignoran la opción `--mobile-access disable`. Para deshabilitar SAML en dispositivos que ejecuten estas versiones, debe deshabilitar SAML como opción de inicio de sesión de cliente en Tableau Server.

`tsm pending-changes apply`

### Opcional: Agregar valor AuthNContextClassRef

Agregue un valor separado por comas para el atributo `AuthNContextClassRef`. Para obtener más información sobre cómo se utiliza este atributo, consulte [Requisitos y notas de compatibilidad con SAML](https://help.tableau.com/current/server/es-es/saml_requ.htm#compatibility).

Para establecer este atributo, ejecute los siguientes comandos:

`tsm configuration set -k wgserver.saml.authcontexts -v <value>`

`tsm pending-changes apply`

## Probar la configuración

1. En el navegador web, abra una página o pestaña nueva y escriba la URL de Tableau Server.
    
    ![Una ventana del navegador web en blanco muestra "http://tableau\_server" en la barra de direcciones.](/tableau/current/es-es/server/es-es/Img/saml_browser.png)
    
    El navegador le redirige al formulario de inicio de sesión de IdP.
2. Escriba su nombre de usuario y contraseña de inicio de sesión único.
    
    ![Cuadro de diálogo de inicio de sesión de SAML con campos para nombre de usuario y contraseña.](/tableau/current/es-es/server/es-es/Img/saml_idp_signon.png)
    
    El IdP verifica las credenciales y le redirige de nuevo a la página de inicio de Tableau Server.

## Personalizar y controlar el acceso a los datos usando atributos de usuario

Los atributos de usuario son metadatos de usuario definidos por su organización. Los atributos de usuario se pueden utilizar para determinar el acceso en un modelo de autorización típico de control de acceso basado en atributos (ABAC). Los atributos de usuario pueden ser cualquier aspecto del perfil de usuario, incluidos los roles de trabajo, la pertenencia a departamentos, el nivel de gestión, etc. También pueden asociarse con contextos de usuario en tiempo de ejecución, como dónde inicia sesión el usuario o su preferencia de idioma.

Al incluir atributos de usuario en su flujo de trabajo, puede controlar y personalizar la experiencia del usuario a través del acceso a los datos y la personalización.

- **Acceso a datos**: Los atributos de usuario se pueden utilizar para aplicar directivas de seguridad de datos. Esto garantiza que los usuarios solo vean la información que corresponda.
- **Personalización**: Al pasar atributos de usuario como la ubicación y el rol, su contenido se puede personalizar para mostrar solo la información relevante para el usuario que accede a él, lo que le facilita encontrar la información que necesita.

**Resumen de los pasos para pasar los atributos de usuario**

El proceso de habilitar atributos de usuario en un flujo de trabajo se resume en los siguientes pasos:

1. Habilitar la configuración de atributos de usuario
2. Incluir atributos de usuario en la confirmación
3. Asegúrese de que el autor del contenido incluya las funciones de atributos de usuario y los filtros pertinentes
4. Revise el contenido

### Paso 1: Habilitar la configuración de atributos de usuario

Por motivos de seguridad, los atributos de usuario solo se validan en un flujo de trabajo de autenticación cuando un administrador del servidor habilita la configuración del atributo de usuario.

1. Abra TSM en un navegador:
    
    https://<nombre-equipo-tsm>:8850. Para obtener más información, consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).
2. En la pestaña CONFIGURACIÓN, seleccione Identidad de usuario y acceso > Método de autenticación.
3. En Método de autenticación, seleccione SAML en el menú desplegable.
4. En el **paso 8**, seleccione la casilla de verificación Habilitar la captura de atributos de usuario durante la autenticación SAML.
5. Cuando termine, haga lo siguiente:
    
    1. Haga clic en Guardar cambios pendientes.
    2. Haga clic en Cambios pendientes, en la parte superior de la página.
    3. Haga clic en Aplicar cambios y reiniciar.

### Paso 2: Incluir el atributo de usuario en la confirmación

Asegúrese de que la confirmación contiene los atributos de usuario.

**Nota:** Los atributos de la respuesta SAML están sujetos al límite de 4096 caracteres, a excepción de los atributos `scope` o `scp`. Si los atributos de la respuesta, incluidos los atributos de usuario, superan este límite, Tableau elimina los atributos y pasa el atributo `ExtraAttributesRemoved` en su lugar. A continuación, el autor del contenido puede crear un cálculo con el atributo `ExtraAttributesRemoved` para determinar cómo mostrar el contenido a los usuarios cuando se detecte el atributo.

**Ejemplo**

Supongamos que tiene un empleado, Fred Suzuki, que es un gerente ubicado en la región sur. Quiere asegurarse de que, cuando Fred revise los informes, solo pueda ver los datos de la región Sur. En un caso como este, puede incluir el atributo de usuario Region en la respuesta SAML como en el siguiente ejemplo.

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### Paso 3: Asegurarse de que el autor del contenido incluya funciones de atributo

Asegúrese de que el autor del contenido incluya las funciones de atributos de usuario y los filtros relacionados para controlar qué datos se pueden mostrar en su contenido. Para garantizar que las confirmaciones de atributos de usuario se pasan a Tableau, el contenido debe contener una de las siguientes funciones de atributos de usuario:

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

La función que usa el autor del contenido depende de si se espera que los atributos de usuario devuelvan un valor único o varios. Para obtener más información sobre estas funciones y ver ejemplos de cada una, consulte [Funciones de usuario](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm#user_attributes) en la ayuda de Tableau.

**Notas:**

- La vista previa del contenido con estas funciones no está disponible cuando se crea en Tableau Desktop o Tableau Cloud. La función devolverá NULL o FALSE. Para asegurarse de que las funciones de usuario funcionan como se espera, recomendamos al autor que revise las funciones después de poner el contenido a disposición.
- Para asegurarse de que el contenido se representa como se espera, el autor del contenido podría considerar incluir un cálculo que use el atributo `ExtraAttributesRemoved` que 1) compruebe este atributo y 2) determine qué hacer con el contenido si lo hace, como mostrar un mensaje. Tableau solo añadirá el `ExtraAttributesRemoved` atributo y eliminará todos los demás atributos (excepto `scp` o `scope`) cuando los atributos del XML de SAML superen los 4096 caracteres. Esto es para garantizar un rendimiento óptimo y respetar las limitaciones de almacenamiento.

**Ejemplo**

Continuando con el ejemplo introducido en [Paso 2: Incluir el atributo de usuario en la confirmación](#step_pass_user_attribute) anterior, para pasar la confirmación de atributo de usuario “Región” a un libro de trabajo, el autor puede incluir `USERATTRIBUTEINCLUDES`. Por ejemplo, `USERATTRIBUTEINCLUDES('Region', [Region])`, donde “Region” es el atributo de usuario y \[Region\] es una columna de los datos. Con el nuevo cálculo, el autor puede crear una tabla con datos de gerentes y ventas. Cuando se agrega el cálculo, el libro de trabajo devuelve valores “Falso” como se esperaba.

![](/tableau/current/es-es/server/es-es/Img/uaf_calc_view.png)

Para mostrar solo los datos asociados con la región sur en el libro de trabajo insertado, el autor puede crear un filtro y personalizarlo para mostrar valores cuando la región sur sea “Verdadero”. Cuando se aplica el filtro, el libro de trabajo se queda en blanco como se esperaba, porque la función devuelve valores “Falso” y el filtro se personaliza para mostrar solo los valores “Verdadero”.

![](/tableau/current/es-es/server/es-es/Img/uaf_filter_view.png)

### Paso 4: Revisar el contenido

Revise y valide el contenido.

**Ejemplo**

Para concluir el ejemplo del [Paso 3: Asegurarse de que el autor del contenido incluya funciones de atributo](#step_include_uaf) anterior, puede ver que los datos de ventas de la vista están personalizados para Fred Suzuki porque su contexto de usuario es la región Sur.

![](/tableau/current/es-es/server/es-es/Img/uaf_embedded_view_south.png)

Los administradores de las regiones representadas en el libro de trabajo deberían ver el valor asociado con su región. Por ejemplo, Sawdie Pawthorne, de la región Oeste, ve datos específicos de su región.

![](/tableau/current/es-es/server/es-es/Img/uaf_embedded_view_west.png)

Los gerentes cuyas regiones no están representadas en el libro de trabajo ven un libro de trabajo en blanco.

### Limitaciones y problemas conocidos

Hay algunos problemas conocidos y limitaciones que debe tener en cuenta al trabajar con funciones de atributos de usuario.