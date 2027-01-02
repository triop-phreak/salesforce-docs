---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 070c41e400e10f56eaeba563078d5cf39332d4bf0ecc5fa9f3c1df7a62cbec16
title: Configurar SCIM con PingFederate
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/scim_config_pingfederate.md
canonical_url: https://help.tableau.com/current/online/es-es/scim_config_pingfederate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 266d6fce7f57b260428acfc43a44b820665a0f70f03e3d88f07e3596e04657b6
description: Configure SCIM user and group provisioning with PingFederate.
---
[Saltar al contenido principal](#main-content)

# Configurar SCIM con PingFederate

Puede configurar la administración de usuarios mediante PingFederate, aprovisionar grupos y asignar roles en el sitio de Tableau Cloud.

Mientras completa los pasos que se describen a continuación, le recomendamos que tenga a mano la documentación de PingFederate para acompañar los procedimientos que se describen a continuación.

**Importante:**

- Estos pasos se refieren a una aplicación de terceros y están sujetos a cambios sin nuestro conocimiento. Si los pasos descritos aquí no coinciden con las pantallas que ve en la cuenta del IdP, puede usar el tema general [SCIM](https://help.tableau.com/current/online/es-es/scim_config_online.htm) junto con la documentación del IdP.
- Los pasos de configuración en el IdP pueden estar en un orden diferente al que ve en Tableau.

## Paso 1: Cumplir con los requisitos previos

Para realizar los procedimientos descritos en este documento, debe cumplir los siguientes requisitos previos:

- **Aprovisionador de SCIM:** La aplicación de aprovisionamiento de SCIM instalada y configurada. Para obtener más información, consulte [Aprovisionador de SCIM](https://docs.pingidentity.com/integrations/scim/pf_scim_connector.html) en la documentación de PingIdentity.
- **Almacén de datos de Ping:** Un almacén de datos, como PingDirectory, configurado. Para obtener más información, consulte [Configurar una conexión LDAP](https://docs.pingidentity.com/pingfederate/12.3/administrators_reference_guide/help_datasourcetasklet_ldapconfigstate.html) en la documentación de PingIdentity.
- **SAML en la configuración de protocolo:** Configurar las opciones de protocolo para la federación SAML.

## Paso 2: Empezar a configurar SAML en Tableau Cloud

Para poder utilizar la funcionalidad de SCIM en Tableau Cloud, es necesario configurar el sitio para que admita el inicio de sesión único de SAML (SSO). Volverá a actualizar esta configuración de SAML más adelante en este tema.

1. Inicie sesión en Tableau Cloud como administrador de sitio y seleccione Configuración > Autenticación.
2. En la pestaña Autenticación, haga clic en el botón Nueva configuración, seleccione SAML desde el menú desplegable Autenticación y luego escriba un nombre para la configuración.
    
    ![Captura de la configuración de autenticación del sitio de Tableau Cloud (nueva página de configuración)](/tableau/current/es-es/online/es-es/Img/saml_config_site3.png)
    
    **Nota:** Las configuraciones creadas antes de enero de 2025 (Tableau 2024.3) no se pueden cambiar de nombre.

1. Omita el paso 1\. Exportar metadatos de IdP. Puede volver a consultar este paso más adelante en este tema.
2. En el paso 2\. Cargue metadatos en Tableau, cargue un marcador de posición .xml archivo de metadatos. Sustituirá este archivo por un archivo de metadatos de .xml válido de PingFederate más adelante en este tema.
3. Haga clic en Guardar.

## Paso 3: Habilitar soporte de SCIM en Tableau Cloud

Siga estos pasos para habilitar la compatibilidad de SCIM en Tableau Cloud. Utilizará la información de esta sección para habilitar SCIM en PingFederate.

1. Inicie sesión en Tableau Cloud como administrador de sitio y seleccione Configuración > Autenticación.
2. En la página Autenticación, en Sistema para la administración de identidades entre dominios (SCIM), haga clic en el botón Nueva configuración.
3. En el cuadro de diálogo Nueva configuración de SCIM, haga lo siguiente:
    
    1. Escriba un nombre para la configuración de SCIM.
    2. Copie la URL base que utilizará en la configuración SCIM de su IdP.
    3. En el menú desplegable Autenticación, seleccione la configuración de autenticación SAML para asociarla con SCIM.
    4. Haga clic en Guardar.
        
        **Nota:** Se rellena la sección Token de SCIM.
        
        ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_tableau_config.png)
4. En Token de SCIM, haga lo siguiente:
    
    1. Haga clic en el botón Nuevo secreto.
    2. En el cuadro de diálogo Nuevo secreto, haga clic de nuevo en el botón Nuevo secreto. Aparecerá un secreto recién generado.
        
        ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_tableau_secret.png)
    3. Pegue el secreto y guárdelo en un lugar seguro. Usaremos el secreto en el paso 4.2.1.
        
        **Importante:**
        
        - Si cierra la configuración de SCIM de antes de añadir el secreto a la configuración de SCIM de su IdP, puede editar la configuración de SCIM, pero se le pedirá que vuelva a hacer clic en Nuevo secreto para generar un secreto nuevo.
        - El secreto está vinculado al usuario administrador del sitio de Tableau que creó la configuración SCIM. Si el rol en el sitio de ese usuario cambia o el usuario ya no es miembro del sitio, el secreto quedará invalidado. En este caso, otro administrador de sitio puede generar un nuevo secreto para la configuración de SCIM existente y agregarlo a la configuración de SCIM del IdP, o crear una nueva configuración de SCIM asegurándose de que la URL base y el secreto se agregan a la configuración SCIM del IdP.
        
        ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_tableau_message.png)
    4. Haga clic en Cerrar.

## Paso 4: Habilitar el inicio de sesión único (SSO) en PingFederate

Para habilitar el SSO de SAML en el entorno de PingFederate, debe realizar lo siguiente:

1. Crear una instancia de adaptador de IdP
2. Configurar una conexión SP
3. Mapear atributos en el almacén de datos de Ping
4. Configurar SSO de SAML

**Importante:** Como recordatorio, los pasos y ejemplos descritos aquí son solo para fines de demostración.

### Paso 4.1: Crear una instancia de adaptador de IdP

Siga cada una de las secciones a continuación para crear el [adaptador de formulario HTML](https://docs.pingidentity.com/pingfederate/latest/administrators_reference_guide/pf_html_form_adapt.html). PingFederate usa adaptadores de IdP, como el adaptador de formulario HTML, para autenticar a los usuarios. Un adaptador de IdP busca información de sesión y proporciona la identificación de usuario a PingFederate.

1. Inicie sesión en la consola administrativa de PingFederate.
2. Seleccione **Autenticación** > **Adaptadores de IdP**.
3. En la página Adaptadores de IdP, haga clic en el botón **Crear nueva instancia** para iniciar la configuración Crear instancia de adaptador.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_adapters_create_new_instance.png)

#### Paso 4.1.1: Crear una instancia de adaptador (parte 1)

1. En la página Crear instancia de adaptador, en la pestaña Tipo, haga lo siguiente:
    
    1. En NOMBRE DE INSTANCIA, escriba un nombre. Por ejemplo, “credentialsValidatoreInstance”.
    2. En ID DE INSTANCIA, escriba un valor. Por ejemplo, “3”.
    3. En la lista desplegable TIPO, seleccione Adaptador de IdP de formulario HTML.
    4. Mantenga INSTANCIA PRINCIPAL tal cual (Ninguna).
    5. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_cred_validator_create_new_instance.png)

#### Paso 4.1.2: Crear un validador de credenciales

1. En la pestaña Adaptador de IdP, haga lo siguiente:
    
    1. Desplácese hasta la parte inferior de la página y haga clic en el botón Administrar validadores de credenciales de contraseña .
    2. En la página Administrar validadores de credenciales de contraseña, haga clic en el botón Crear nueva instancia .
2. En la página Crear instancia de validador de credenciales, en la pestaña Tipo , haga lo siguiente:
    
    1. En NOMBRE DE INSTANCIA, escriba un nombre. Por ejemplo, “credentialsValidatorInstance”.
    2. En ID DE INSTANCIA, escriba un valor. Por ejemplo, “3”.
    3. En la lista desplegable TIPO , seleccione Validador de credenciales de contraseña de nombre de usuario LDAP.
    4. Mantenga INSTANCIA PRINCIPAL tal cual (Ninguna).
    5. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_cred_validator_type.png)
3. En la pestaña Configuración de instancia, haga lo siguiente:
    
    1. En la lista desplegable ALMACÉN DE DATOS DE LDAP , seleccione la fuente de datos del directorio de ping que se configuró anteriormente.
    2. En el campo BASE DE BÚSQUEDA, escriba lo siguiente: dc=example,dc=com.
    3. En el campo FILTRO DE BÚSQUEDA, escriba lo siguiente: mail=${username}
    4. Mantenga los otros ajustes como están.
    5. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_cred_validator_instance_config.png)
4. En la pestaña Resumen, revise los detalles y haga clic en el botón Guardar.
5. De vuelta en la página Administrar validadores de credenciales de contraseña, haga clic en el botón Listo.
6. De vuelta en la página Crear instancia de adaptador, en la sección Instancia del validador de credenciales de contraseña, haga lo siguiente:
    
    1. Haga clic en el enlace Agregar una nueva fila a “Validadores de credenciales”.
    2. En el menú desplegable que se muestra, seleccione la instancia de validador recién creada. Por ejemplo, “credentialsValidatorInstance”.
    3. Haga clic en el vínculo Actualizar.
    4. Haga clic en el botón Siguiente.

#### Paso 4.1.3: Crear una instancia de adaptador (parte 2)

1. De vuelta en la pestaña Contrato extendido, haga lo siguiente:
    
    1. En la sección Extender el contrato, haga lo siguiente:
        
        1. En el cuadro de texto, escriba “sn” y haga clic en el botón Agregar.
    2. Haga clic en el botón Siguiente.
2. En la pestaña Atributos de adaptador, haga lo siguiente:
    
    1. En el menú desplegable ATRIBUTO DE CLAVE DE USUARIO ÚNICA, seleccione nombre de usuario.
    2. Para el nombre de usuario, seleccione la casilla de verificación Seudónimo.
    3. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_adpaters_adapter_attributes.png)
3. En la pestaña Asignación de contrato de adaptador, haga clic en el botón Configurar contrato de adaptador.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_adapters_contract_mapping_configure_adapter_contract.png)

#### Paso 4.1.4: Configurar la asignación de contratos de adaptador (parte 1)

1. En la pestaña Búsqueda de fuentes de adaptador y usuarios, haga clic en el botón Agregar fuente de atributo.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_adapters_add_attribute_source.png)

#### Paso 4.1.5: Configurar fuentes de atributos y búsqueda de usuarios

1. En la pestaña Almacén de datos, haga lo siguiente:
    
    1. En ID DE FUENTE DE ATRIBUTO, escriba un nombre. Por ejemplo, “attributeSourceUserLookup”.
    2. En DESCRIPCIÓN DE FUENTE DE ATRIBUTO, escriba una descripción. Por ejemplo, “attributeSourceId”.
    3. En ALMACÉN DE DATOS ACTIVO, seleccione el almacén de datos del directorio de ping que se configuró anteriormente.
    4. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_adapters_lookup_data_store.png)
2. En la pestaña Búsqueda de directorios LDAP, haga lo siguiente:
    
    1. Para BASE DN, escriba lo siguiente: dc=example,dc=com
    2. En la sección Atributos que se deben devolver de la búsqueda, haga lo siguiente:
        
        1. En la columna CLASE DE OBJETO RAÍZ, seleccione Mostrar todos los atributos.
        2. En la columna Opción, en el cuadro de texto, seleccione givenName y haga clic en el botón Agregar atributo.
        3. En el cuadro de texto, seleccione sn y haga clic en el botón Agregar atributo.
    3. Haga clic en el botón Siguiente.
3. En la pestaña Filtro LDAP, haga lo siguiente:
    
    1. En el cuadro de texto FILTRO, escriba lo siguiente: mail=${username}
    2. Haga clic en el botón Siguiente.
4. En la pestaña Resumen, haga clic en el botón Guardar
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_adapters_lookup_summary.png)

#### Paso 4.1.6: Configurar la asignación de contratos de adaptador (parte 2)

1. En la pestaña Fuentes de atributos y búsqueda de usuarios, seleccione el contrato de adaptador que acaba de crear. Por ejemplo, “attributeSourceId”.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_adapters_contract_mapping_lookup.png)
2. En la pestaña Cumplimiento de contratos del adaptador, haga lo siguiente:
    
    1. En givenName, en la lista desplegable Origen, seleccione LDAP (attributeSourceId). En la lista desplegable Valor, seleccione givenName.
    2. En policy.action, en la lista desplegable Origen, déjelo como está (Adaptador).
    3. Para sn, en la lista desplegable Origen, seleccione LDAP (attributeSourceId). En la lista desplegable Valor, seleccione SN.
    4. Para el nombre de usuario, mantenga el valor tal cual (Adaptador).
    5. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_adapters_contract_mapping_fulfillment.png)
3. En la pestaña Criterios de emisión, haga clic en el botón Siguiente.
4. En la pestaña Resumen, revise los detalles y haga clic en el botón Guardar.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_adapters_contract_mapping_summary.png)

### Paso 4.2: Crear una conexión SP

Siga cada una de las secciones a continuación para crear una conexión SP. PingFederate usa conexiones SP para el inicio de sesión único (SSO) iniciado por el IdP.

1. En la consola administrativa de PingFederate, vaya a Aplicaciones > Conexiones SP.
2. En el página Conexiones SP, haga clic en el botón Crear conexión.
3. En la pestaña Plantilla de conexión, mantenga el ajuste tal cual (NO USAR UNA PLANTILLA PARA ESTA CONEXIÓN) y haga clic en el botón Siguiente.
4. En la pestaña Tipo de conexión, haga lo siguiente:
    
    1. Seleccione la casilla de verificación Perfiles de SSO del navegador.
        
        1. En la lista desplegable PROTOCOLO, mantenga el valor tal cual (SAML 2.0).
    2. Seleccione la casilla de verificación APROVISIONAMIENTO SALIENTE.
    3. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_connection_type.png)
5. En la pestaña Opciones de conexión, haga clic en el botón Siguiente.
6. En la pestaña Importar metadatos, mantenga el valor tal cual (NINGUNO) y haga clic en el botón Siguiente.
7. En la pestaña Información general, haga lo siguiente:
    
    1. Para ID DE ENTIDAD DE SOCIOS, escriba el ID de entidad de Tableau Cloud de la configuración de SAML en Tableau Cloud que inició en el paso 2. Por ejemplo, “https://sso.online.tableau.com/public/sp/metadata/25db875a-cace-4769-8429-d7b210879ef2/36673dc4-e2c1-4970-976f-255bda6036cb”.
        
        ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_tableau_cloud_metadata.png)
    2. En NOMBRE DE CONEXIÓN, escriba un nombre. Por ejemplo, “Conector SCIM”.
    3. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_general.png)
8. En la pestaña Aprovisionamiento saliente, haga clic en el botón Configurar aprovisionamiento.

#### Paso 4.2.1: Crear el canal de configuración

1. En la pestaña Destino, haga lo siguiente:
    
    1. Para URL de SCIM, escriba la URL base de la configuración de SCIM en Tableau Cloud que creó en el paso 3. Por ejemplo, “https://scim.online.tableau.com/pods/cd-main/sites/25db875a-cace-4769-8429-d7b210879ef2/scim/v2”.
    2. Para VERSIÓN DE SCIM, mantenga el valor tal cual (2.0).
    3. En la lista desplegable MÉTODO DE AUTENTICACIÓN, seleccione OAUTH 2 BEARER TOKEN.
    4. Para TOKEN DE ACCESO, escriba el secreto del token SCIM de la configuración de SCIM en Tableau Cloud que creó en el paso 3.
    5. Para IDENTIFICADOR DE USUARIO ÚNICO, mantenga el valor tal como está (nombre de usuario).
    6. Para RESULTADOS POR PÁGINA, introduzca el siguiente valor: 25. Recomendamos cambiar este valor para obtener mejor rendimiento.
    7. Para OPCIONES DE APROVISIONAMIENTO, asegúrese de que las siguientes casillas de verificación estén seleccionadas:
        
        1. CREACIÓN DE USUARIO
        2. ACTUALIZACIÓN DE USUARIO
        3. DESHABILITACIÓN/ELIMINACIÓN DEL USUARIO
        4. USUARIOS DESHABILITADOS DEL APROVISIONAMIENTO
    8. Para ELIMINAR ACCIÓN DEL USUARIO, mantenga ese valor tal como está (Deshabilitar). Recomendamos esta opción para cambiar el rol del usuario a Sin licencia en Tableau Cloud si se elimina de PingFederate IdP.
    9. Para ORIGEN DEL NOMBRE DE GRUPO, haga lo siguiente:
        
        1. En la lista desplegable, mantenga el valor tal cual (Nombre común).
        2. Seleccione la casilla de verificación USAR PARCHE PARA ACTUALIZACIONES GRUPALES.
    10. Para URNS DE ESQUEMA DE ATRIBUTOS PERSONALIZADOS, escriba el siguiente valor:
        
        urn:ietf:params:scim:schemas:extension:tableau:3.0:User,urn:ietf:params:scim:schemas:extension:tableau:3.0
    11. Haga clic en el botón Siguiente.
2. En la página Configurar canales, en la pestaña Destino, haga clic en el botón Crear.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_channels_target.png)
3. En la pestaña Información del canal, en NOMBRE DEL CANAL, introduzca un nombre y haga clic en el botón Siguiente.
4. En la pestaña Origen, haga lo siguiente:
    
    1. En la lista desplegable ALMACÉN DE DATOS ACTIVOS, seleccione el almacén de datos de Ping.
    2. En la lista desplegable TIPO, seleccione LDAP.
    3. Haga clic en el botón Siguiente.
5. En la pestaña Ajustes de origen, valide los siguientes valores:
    
    1. Para INDICAR ATRIBUTO DE GUID, el valor es entryUUID.
    2. Para ATRIBUTO DE MIEMRBO DE GRUPO, el valor es uniqueMember.
    3. Para CLASE DE OBJETO DE USUARIO, el valor es inetOrgPerson.
    4. Para CLASE DE OBJETO DE GRUPO, el valor es groupOfUniqueNames.
    5. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_channels_source_settings_top.png)  
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_channels_source_settings_bottom.png)
6. En la pestaña Ubicación de origen, haga lo siguiente:
    
    1. Para BASE DN, escriba lo siguiente: dc=example,dc=com
    2. En la sección Usuarios, en FILTRO, escriba lo siguiente: objectClass=inetOrgPerson
    3. En la sección Grupos, en FILTRO, escriba lo siguiente: objectClass=groupOfUniqueNames
    4. Haga clic en el botón Siguiente.
7. En la pestaña Mapeo de atributos, haga lo siguiente:
    
    1. Edite el atributo userName a “mail” haciendo lo siguiente:
        
        1. En la fila Nombre de usuario, haga clic en Editar.
        2. En la clase Objeto raíz, seleccione <Mostrar todos los atributos>.
        3. En la lista desplegable Atributos, seleccione mail.
        4. Haga clic en el botón Agregar atributo.
        5. Junto al atributo uuid, haga clic en el vínculo Eliminar.
    2. Mantenga los atributos restantes como están.
    3. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_channels_attribute_mapping.png)
8. En la pestaña Activación y resumen, haga lo siguiente:
    
    1. En Estado del canal, seleccione Activo.
    2. Haga clic en el botón Guardar borrador.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_channels_summary_top.png)  
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_channels_summary_bottom.png)

### Paso 4.3: Asignar atributos SCIM a su almacén de datos de Ping

Siga los pasos a continuación para asignar los atributos SCIM en el almacén de datos de Ping a través de la consola administrativa de PingData.

1. Inicie sesión en su consola administrativa de PingData.
2. En el panel de navegación izquierdo, vaya hasta Esquema LDAP y haga clic en la pestaña Tipos de atributo.

#### Paso 4.3.1: Crear nuevos tipos de atributos

1. Haga clic en el botón Acciones y seleccione Nuevo tipo de atributo.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_data_store_attribute_type.png)
2. En el cuadro de diálogo Nuevo tipo de atributo, haga lo siguiente:
    
    1. En Nombre, escriba lo siguiente: siteRoles
    2. En Descripción, introduzca una descripción. Por ejemplo, “Atributo personalizado para roles en el sitio en Tableau Cloud”.
    3. Haga clic en Guardar.
3. Repita el paso anterior y realice lo siguiente en el cuadro de diálogo Nuevo tipo de atributo:
    
    1. En Nombre, escriba lo siguiente: entitlements
    2. En Descripción, introduzca una descripción. Por ejemplo, “Atributo personalizado para derechos en Tableau Cloud”.
    3. Haga clic en Guardar.

#### Paso 4.3.2: Crear una nueva clase de objeto

1. En la parte superior de la página, haga clic en la pestaña Clase de objeto, haga clic en el botón Acciones y, a continuación, seleccione Nueva clase de objeto.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_data_store_object_class.png)
2. En el cuadro de diálogo Nueva clase de objeto, haga lo siguiente:
    
    1. En Nombre, escriba lo siguiente: Tableau.
    2. En Descripción, introduzca una descripción. Por ejemplo, “Agregar el atributo siteRoles como entitlements (derechos)”.
    3. En la lista desplegable Principal, seleccione inetOrgPerson.
    4. En la lista desplegable Tipo, seleccione Structural.
    5. En la sección Atributos, haga lo siguiente:
        
        1. Para Atributo requerido, busque y seleccione sn y haga clic en el botón de flecha Agregar elemento.
        2. Para Atributos requeridos, busque y seleccione cn y haga clic en el botón de flecha Agregar elemento.
        3. En Atributos requeridos, busque y seleccione objectClass y haga clic en el botón de flecha Agregar elemento.
        4. En Atributos opcionales, busque y seleccione siteRoles y haga clic en el botón de flecha Añadir elemento.
        5. Para Atributos opcionales, busque y seleccione derechos y haga clic en el botón de flecha Agregar elemento.
    6. Haga clic en Guardar.

### Paso 4,4: configurar SAML

Siga el procedimiento que se indica a continuación para editar la conexión SP que creó anteriormente para admitir el SSO de SAML.

1. En la consola administrativa de PingFederate, en la parte superior de la página, seleccione Aplicaciones > Conexiones SP.
2. En la página Conexiones SP, haga lo siguiente:
    
    1. Haga clic en el nombre de la conexión que ha creado en el paso 4.2.
    2. Haga clic en la pestaña Conexión.
3. En la pestaña Conexión, mantenga las selecciones tal como están y haga clic en el botón Siguiente.
4. En la pestaña Opciones de conexiones, mantenga la selección tal cual (BROWSER SSO) y haga clic en el botón Siguiente.
5. En la pestaña Importar metadatos, mantenga la selección tal cual (NONE) y haga clic en el botón Siguiente.
6. En la pestaña Información general, haga lo siguiente:
    
    1. Para ID DE ENTIDAD DE SOCIOS, reemplace el texto con el ID de entidad de Tableau Cloud de la configuración de SAML en Tableau Cloud que inició en el paso 2. Por ejemplo, https://sso.online.tableau.com/public/sp/metadata/25db875a-cace-4769-8429-d7b210879ef2/36673dc4-e2c1-4970-976f-255bda6036cb.
    2. (Opcional) Edite el NOMBRE DE LA CONEXIÓN.
    3. Haga clic en el botón Siguiente.
7. En la pestaña SSO de navegador, haga clic en el botón Configurar SSO de navegador.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_broswer.png)
8. En la pestaña Perfiles SAML, haga lo siguiente:
    
    1. En la sección Perfiles de inicio de sesión único (SSO), haga lo siguiente:
        
        1. Seleccione la casilla de verificación SSO INICIADO POR IDP.
        2. Seleccione la casilla de verificación SSO INICIADO POR SP.
    2. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_browser_SAML_profile.png)
9. En la pestaña Duración de la confirmación, mantenga los valores tal cual y haga clic en el botón Siguiente.
10. En la pestaña Creación de confirmaciones, haga clic en el botón Configurar creación de confirmaciones.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_browser_assertion_creation.png)
11. En la pestaña Mapeo de identidades, mantenga la selección tal cual (ESTÁNDAR) y haga clic en el botón Siguiente.
12. En la pestaña Contrato de atributo, haga lo siguiente:
    
    1. En la sección Formato de nombre de sujeto, mantenga el valor tal como está (urn:oasis:names:tc:SAML:nameid-format:unspecified).
    2. En la sección Extender el contrato, haga lo siguiente:
        
        1. En el cuadro de texto, escriba lo siguiente: Nombre
        2. En Formato de nombre de atributo, seleccione urn:oasis:names:tc:SAML:2.0:attrname-format:basic.
        3. Haga clic en el botón Agregar.
        4. En el cuadro de texto, escriba lo siguiente: Apellido
        5. En Formato de nombre de atributo, seleccione urn:oasis:names:tc:SAML:2.0:attrname-format:basic.
        6. Haga clic en el botón Agregar.
    3. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_attr_contract.png)
13. En la pestaña Asignación de origen de autenticación, haga clic en el botón Asignar nueva instancia de adaptador.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_source_mapping.png)
14. En la página Asignación de adaptador de IdP, en la pestaña Instancia de adaptador, seleccione el adaptador que ha creado en el paso 4.1.1 y haga clic en el botón Siguiente. Por ejemplo, “credentialsValidatorInstance”.
15. En la pestaña Método de mapeo, mantenga el valor tal cual (USAR SOLO LOS VALORES DE CONTRATO DEL ADAPTADOR EN LA CONFIRMACIÓN SAML) y haga clic en el botón Siguiente.
16. En la pestaña Cumplimiento de contrato de atributo, haga lo siguiente:
    
    1. Junto a FirstName, haga lo siguiente:
        
        1. En el menú desplegable, seleccione Adaptador.
        2. En la lista desplegable de valor, seleccione givenName.
    2. Junto a LastName, haga lo siguiente:
        
        1. En el menú desplegable, seleccione Adaptador.
        2. En la lista desplegable de valor, seleccione sn.
    3. Junto a SAML\_SUBJECT,
        
        1. En el menú desplegable, seleccione Adaptador.
        2. En la lista desplegable de valor, seleccione username.
    4. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_fulfillment.png)
17. En la pestaña Criterios de emisión, haga clic en el botón Siguiente.
18. En la pestaña Resumen, revise los detalles y haga clic en el botón Listo.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_idp_summary.png)
19. En la pestaña Creación de confirmaciones, revise los detalles y haga clic en el botón Listo.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_auth_source.png)
20. En la pestaña Creación de confirmaciones, haga clic en el botón Siguiente.
21. En la página Configuración de protocolo, haga clic en el botón Configurar ajustes de protocolo.
22. En la página Configuración de protocolo , en la pestaña URL del servicio consumidor de confirmaciones, haga lo siguiente:
    
    1. En Predeterminado, seleccione la casilla de verificación.
    2. En Enlace, seleccione POST.
    3. En URL del extremo, escriba la URL de ACS de la configuración de SAML en Tableau Cloud que inició en el paso 2 y haga clic en el botón Agregar. Por ejemplo, “https://sso.online.tableau.com/public/sp/SSO/25db875a-cace-4769-8429-d7b210879ef2/36673dc4-e2c1-4970-976f-255bda6036cb”.
    4. Haga clic en el botón Siguiente.
23. En la pestaña Enlaces SAML permitidos, haga lo siguiente:
    
    1. Asegúrese de que las casillas de verificación POST y REDIRECT estén activadas y elimine las selecciones de las otras casillas de verificación.
    2. Haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_browser_protocol_settings.png)
24. En la pestaña Directiva de firma, haga clic en el botón Siguiente.
25. En la pestaña Directiva de cifrado, mantenga la selección tal cual (Ninguno) y haga clic en el botón Siguiente.
26. En la pestaña Resumen, revise los detalles y haga clic en el botón Listo.
27. En la página SSO del navegador, en la pestaña Configuración de protocolo, haga clic en el botón Siguiente.
28. En la pestaña Resumen, revise los detalles y haga clic en el botón Listo.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_browser_summary_top.png)  
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_browser_summary_bottom.png)
29. En la página Conexión SP, en la pestaña Información general, haga clic en el botón Siguiente.
30. En la pestaña Configurar SSO de navegador, haga clic en el botón Siguiente.
31. En la pestaña Credenciales, haga clic en el botón Configurar credenciales.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_credentials.png)
32. En la pestaña Ajustes de firma digital, complete _uno_ de estos pasos: 
    
    - Si ya tiene un certificado de firma válido, haga lo siguiente:
        
        1. En el menú desplegable FIRMAR CERTIFICADO, seleccione el certificado existente y haga clic en el botón Siguiente.
        2. Salte al paso 38.
    - Si no tiene un certificado de firma válido, haga lo siguiente:
        
        1. Haga clic en el botón Administrar certificados.
        2. Vaya al paso 33.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_credentials_digital_sig_settings.png)
33. En el página Administración de certificado, haga clic en el botón Crear.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_credentials_certificate_management.png)
34. En la página Crear certificado, en la pestaña Crear certificado, haga lo siguiente:
    
    1. En NOMBRE COMÚN, escriba un nombre. Por ejemplo, “PingFedCert”.
    2. Para ORGANIZACIÓN, escriba un nombre. Por ejemplo, “Tableau”.
    3. Para PAÍS, escriba un nombre de país.
    4. Haga clic en el botón Siguiente.
35. En la pestaña Resumen, asegúrese de que la casilla de verificación CONVERTIR EN CERTIFICADO ACTIVO esté activada y haga clic en el botón Guardar.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_credentials_cert_manage_cert_summary.png)
36. En el página Administración de certificado, haga clic en el botón Listo.
37. En la página Credenciales, haga lo siguiente:
    
    1. En la lista desplegable CERTIFICADO DE FIRMA, seleccione el certificado recién creado.
    2. Haga clic en el botón Siguiente.
38. En el página Resumen, haga clic en el botón Listo.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_sp_connections_sp_credentials_digital_sig_settings_summary.png)
39. En la página Conexión SP, en la pestaña Aprovisionamiento saliente, haga clic en el botón Siguiente.
40. En la pestaña Activación y resumen, revise los detalles y haga clic en el botón Listo.

## Paso 5: Exportar metadatos de PingFederate

Para terminar de configurar SAML en Tableau Cloud, necesitará el archivo de metadatos de SAML (.xml) de PingFederate para cargarlo en Tableau Cloud.

1. En la consola administrativa de PingFederate, seleccione Sistema > Metadatos de protocolo > Exportación de metadatos.
2. En la página Exportación de metadatos, en la pestaña Función de metadatos, mantenga la selección tal como está (SOY EL PROVEEDOR DE IDENTIDAD (IDP)) y haga clic en el botón Siguiente.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_metadata_export_role.png)
3. En la pestaña Modo de metadatos, mantenga la selección tal cual (USAR UNA CONEXIÓN PARA LA GENERACIÓN DE METADATOS) y haga clic en el botón Siguiente.
4. En la pestaña Metadatos de conexión, seleccione la conexión SP que creó en el paso 4.2 y haga clic en el botón Siguiente.
5. En la pestaña Firma de metadatos, en la lista desplegable CERTIFICADO DE FIRMA, seleccione el certificado que creó en el paso 4.4 y, a continuación, haga clic en el botón Siguiente.
6. En la pestaña Exportar y resumen, haga clic en el botón Exportar para descargar el archivo de metadatos de PingFederate y, a continuación, haga clic en el botón Listo.
    
    ![](/tableau/current/es-es/online/es-es/Img/pingfed_scim_metadata_summary.png)

## Paso 6: Terminar de configurar SAML en Tableau Cloud

Los siguientes pasos deben realizarse en Tableau Cloud.

1. De regreso en Tableau Cloud, en la página Nueva configuración, en 2\. Cargar metadatos en Tableau, haga clic en Seleccionar un archivo y vaya hasta el archivo de metadatos SAML que guardó desde PingFederate en el Paso 5. Esto llena automáticamente los valores ID de entidad de proveedor de identidad y URL del servicio SSO.
2. Asigne los nombres de atributos (afirmaciones) en 3\. Mapee los atributos a los nombres de atributos correspondientes en PingFederate.
3. En el paso 4\. Seleccionar valores predeterminados para insertar vistas, seleccione la experiencia que desea habilitar cuando los usuarios acceden al contenido insertado. Para obtener más información, consulte la sección [Acerca de habilitar la inserción de iFrame](#enable-iframe-embedding) más abajo.
4. Haga clic en el botón Guardar y continuar.

## Acerca de habilitar la inserción de iFrame

**Nota:** Solo se aplica a Tableau Cloud.

Después de habilitar SAML en el sitio, necesita especificar cómo iniciarán sesión los usuarios para obtener acceso a las vistas insertadas en páginas web. Estos pasos configuran Okta para permitir la autenticación con un marco en línea (iFrame) para visualizaciones insertadas. La inserción de marcos flotantes puede ofrecer una mejor experiencia de usuario al iniciar sesión en las visualizaciones insertadas en vistas. Por ejemplo, si un usuario ya está autenticado con su proveedor de identidad y la inserción de iFrame está habilitada, el usuario se podría autenticar sin problemas con Tableau Cloud al navegar por páginas con visualizaciones insertadas.

**Aviso**: Los marcos flotantes pueden ser vulnerables a los ataques por secuestro de clics. El _secuestro de clics_ es un tipo de ataque dirigido a páginas web en el que el atacante intenta hacer que los usuarios hagan clic o escriban contenido mostrando la página que quiere atacar en una capa transparente sobre una página no relacionada. En el contexto de Tableau Cloud, alguien puede intentar perpetrar un ataque por secuestro de clics para capturar credenciales de usuario o para lograr que un usuario autenticado cambie la configuración. Para obtener más información sobre los ataques por secuestro de clics, consulte [Secuestro de clics](https://www.owasp.org/index.php/Clickjacking) (Ataque por redireccionamiento de UI, en inglés) en el sitio web de Open Web Application Security Project.

## Notas sobre la compatibilidad de SCIM con PingFederate

- Debido a las limitaciones de PingFederate, una actualización de siteRole en un grupo no iniciará las actualizaciones de siteRole en los usuarios de ese grupo. Esto podría resultar en una asignación de atributos siteRole obsoleta. Para solucionar este problema, puede utilizar una actualización de atributo no personalizada junto con la actualización del atributo siteRole para iniciar la actualización de siteRole. Esto se puede hacer de forma manual o automática utilizando una de las siguientes opciones:
    
    - Administre siteRoles solo en el objeto de usuario.
    - Después de una actualización de grupo, actualice manualmente cualquiera de los atributos de ese usuario. No tiene que ser un atributo compatible con SCIM como el rol en el sitio. Puede ser un atributo de descripción o de nombre.
    - Configure una expresión OGNL en PingFederate y realice actualizaciones de pertenencia al grupo antes de que se haya iniciado el servidor de Ping. Una vez que inicie Ping Server, se activará una actualización del atributo siteRole.
    - Configurar una expresión OGNL en PingFederate. Además, configure un grupo estático invertido y un trabajo cron para activar las actualizaciones de siteRole.
- Una expresión OGNL en PingFederate evaluará los atributos del usuario y su pertenencia al grupo para determinar su siteRole.