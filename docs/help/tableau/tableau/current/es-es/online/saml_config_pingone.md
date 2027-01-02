---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b9ce4948dc89226f3c5aa8358674d9a1ce22c9468e8887b4ccc90aadf8016ae
title: Configurar SAML con PingOne
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/saml_config_pingone.md
canonical_url: https://help.tableau.com/current/online/es-es/saml_config_pingone.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67c337b2052ccfa34cd407a12cc46c21d405a9a2a48f99bd18b236fd8a10a858
description: Configure PingOne as a SAML identity provider for Tableau Cloud or TCM.
---
[Saltar al contenido principal](#main-content)

# Configurar SAML con PingOne

Si usa PingOne como proveedor de identidades SAML (IdP), puede usar la información de este tema para configurar autenticación SAML para Tableau Cloud o Tableau Cloud Manager (TCM).

**Notas:** 

- Estos pasos se refieren a una aplicación de terceros y están sujetos a cambios sin nuestro conocimiento. Si los pasos descritos aquí no coinciden con las pantallas que ve en la cuenta del IdP, puede usar los [pasos de configuración de SAML](https://help.tableau.com/current/online/es-es/saml_config_site.htm#SAML), los genéricos y la documentación del IdP.
- A partir de febrero de 2022, la autenticación multifactor (MFA) a través de su proveedor de identidad (IdP) de SSO SAML es un requisito de Tableau.
- Los pasos de configuración en el IdP pueden estar en un orden diferente al que ve en Tableau.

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

En PingOne, haga lo siguiente:

**Nota:** Para TCM, utilice la "aplicación Tableau Cloud" en el IdP para configurar la autenticación de TCM.

1. Abra una nueva pestaña o ventana del navegador, inicie sesión en su cuenta de PingOne y luego haga clic en la pestaña Aplicaciones.
2. En Catálogo de aplicaciones busque y seleccione Tableau Cloud.
3. Haga clic en Configuración > Guardar y publicar y, a continuación, haga clic en el enlace Descargar junto a Metadatos SAML y guarde el archivo de metadatos SAML de PingOne en su equipo.
    
    ![](/tableau/current/es-es/online/es-es/Img/saml_config_pingone3.png)

## Paso 2: Configurar SAML en Tableau Cloud o TCM

Complete los siguientes pasos después de descargar el archivo de metadatos SAML de PingOne, como se describe en la sección anterior.

**Para Tableau Cloud**

1. De regreso en Tableau Cloud, en la página Nueva configuración, en 2\. Cargar metadatos en Tableau, haga clic en Seleccionar un archivo y vaya hasta el archivo de metadatos SAML que descargó de su cuenta PingOne.
2. Continúe al Paso 3: Mapear atributos y complete los pasos restantes tal como se describe.
3. En el paso 4\. Elija la opción predeterminada para las vistas insertadas, puede seleccionar opcionalmente cómo se autentican los usuarios en las vistas insertadas.
4. Haga clic en el botón Guardar y continuar.
5. En el paso 5\. Obtener metadatos de Tableau Cloud, haga clic en el botón Exportar metadatos y guarde el archivo de metadatos de Tableau en el equipo.
    
    De forma predeterminada, este archivo se denomina **saml\_sp\_metadata.xml**.

**Para TCM**

1. En TCM, en la página Autenticación, en 2\. Cargar metadatos en Tableau, haga clic en Seleccionar un archivo y vaya hasta el archivo de metadatos SAML que descargó de su cuenta PingOne.
2. Continúe al Paso 3: Emparejar aserciones y complete los pasos restantes tal como se describe.
3. Haga clic en el botón Guardar y continuar.
4. En el paso 4\. Obtener metadatos de Tableau Cloud, haga clic en el botón Exportar metadatos y guarde el archivo de metadatos de Tableau en el equipo.
    
    De forma predeterminada, este archivo se denomina **saml\_sp\_metadata.xml**.

## Paso 3. Configurar la aplicación Tableau Cloud en su IdP

**Nota:** Para TCM, utilice la "aplicación Tableau Cloud" en el IdP para configurar la autenticación de TCM.

1. De regreso en su cuenta de PingOne, en la aplicación Tableau Cloud, navegue a Configuración.
2. En la página 1\. SSO Instructions (Instrucciones para SSO), haga clic en Continue to Next Step (Continuar al siguiente paso).
3. En la página 2\. página Configurar la conexión, haga clic en Seleccionar archivo para Cargar metadatos y cargue el archivo de metadatos de Tableau Cloud o TCM que guardó de Tableau Cloud o TCM.
4. Haga clic en Continuar hasta el paso siguiente.

Al importar los metadatos de Tableau Cloud o TCM como parte de la configuración de SAML para PingOne, el certificado incrustado en los metadatos no se aplica a la definición de aplicación de IdP. Eso puede provocar el error siguiente cuando los usuarios cierren sesión en el sitio de SAML:

_Parece que el certificado de inicio de sesión no se configuró._

### Configurar el certificado de PingOne

Para resolver el error de cierre de sesión, puede descargar el certificado de Tableau Cloud o TCM, convertir la codificación DER en Base-64 y luego cargar el certificado en PingOne.

Los pasos para convertir el certificado se refieren únicamente a Windows.

En Tableau Cloud, haga lo siguiente:

1. De vuelta en Tableau Cloud, compruebe que SAML está seleccionado y está en la página Nueva configuración.
2. En el paso 5\. Obtener metadatos de Tableau Cloud, de Método 2: Copiar metadatos y descargar el certificado, haga clic en Descargar certificado y guarde el archivo .cer en su equipo.
    
    ![](/tableau/current/es-es/online/es-es/Img/saml_config_pingone5.png)

Como alternativa, en TCM haga lo siguiente:

1. De vuelta en TCM, compruebe que SAML está seleccionado y está en la página Nueva autenticación.
2. En el paso 4\. Obtener metadatos de Tableau Cloud, de Método 2: Copiar metadatos y descargar el certificado, haga clic en Descargar certificado y guarde el archivo .cer en su equipo.
    
    ![](/tableau/current/es-es/online/es-es/Img/saml_config_pingone5.png)

En su equipo, haga lo siguiente:

1. Haga doble clic en el archivo .cer descargado y haga clic en Abrir.
2. En el cuadro de diálogo Certificado, seleccione la pestaña Detalles y haga clic en Copiar a archivo.
3. En el Asistente para exportación de certificados, haga lo siguiente:
    
    1. Haga clic en Siguiente en la pantalla inicial y seleccione X.590 codificado base 64 (.CER).
    2. Haga clic en Siguiente y especifique el nombre y la ubicación del archivo que va a exportar.
    3. Haga clic en Siguiente, revise la información resumida y luego haga clic en Finalizar.

En PingOne, haga lo siguiente:

1. En la cuenta de PingOne, vuelva a las páginas de configuración de la aplicación para Tableau Cloud o TCM.
2. En Step 2. Configure your connection (Paso 2. Configurar la conexión), haga clic en Choose File (Elegir archivo) para Verification Certificate (Certificado de verificación) y cargue el nuevo archivo .cer que creó.
    
    ![](/tableau/current/es-es/online/es-es/Img/saml_config_pingone6.png)

## Paso 4: Probar la configuración de SAML

En PingOne, haga lo siguiente:

- Agregue un usuario de muestra a PingOne y asígnelo a la aplicación Tableau Cloud o TCM.

En Tableau Cloud, haga lo siguiente:

1. Agregue ese usuario de PingOne a Tableau Cloud para probar la configuración de SAML.
    
    - Para agregar usuarios en Tableau Cloud, consulte el tema [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm).
    - Para agregar usuarios en TCM, consulte el tema [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm).
2. Aplique _una_ de las siguientes opciones:
    
    - En Tableau Cloud, en 7\. Probar la configuración haciendo clic en el botón Probar configuración.
    - En TCM, en la página Autenticación, en 6\. Probar la configuración haciendo clic en el botón Probar configuración.

Le recomendamos que pruebe la configuración de SAML para evitar escenarios de bloqueo. Probar la conexión ayuda a asegurarse de haber configurado SAML correctamente antes de cambiar el tipo de autenticación de sus usuarios a SAML. Para probar la configuración correctamente, asegúrese de que haya al menos un usuario con el que pueda iniciar sesión y que ya esté aprovisionado en el IdP y agregado a su Tableau Cloud o TCM con el tipo de autenticación SAML configurado.

## Paso 5: agregar usuarios adicionales al sitio de Tableau Cloud o TCM habilitado para SAML

Siga estos pasos para agregar usuarios adicionales a la vista. Los pasos descritos en esta sección se realizan en la página Usuarios de Tableau Cloud o TCM.

1. Después de completar los pasos anteriores, desde el panel izquierdo, navegue hasta la página Usuarios.
2. Siga el procedimiento descrito en:
    
    - [Añadir usuarios a un sitio](https://help.tableau.com/current/online/es-es/sites_addusers.htm) para Tableau Cloud
    - [Administrar usuarios con Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_users.htm) para TCM