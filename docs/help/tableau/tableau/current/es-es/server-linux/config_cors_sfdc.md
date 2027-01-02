---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bf3f01b621b4c510744ed2927998cfe4aa7fdce44afc1e7e509aa8c83c19ddf
title: Configurar CORS en Salesforce.com para la integración de Einstein Discovery en Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd7b48d53e73c3a063c3387b0c860aae24e7eab02054c71345127f484becf11c
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Configurar CORS en Salesforce.com para la integración de Einstein Discovery en Tableau Server

En la versión 2021.1.0 se agregó la capacidad de integrar predicciones de Einstein Discovery en dashboards de Tableau. Puede hacerlo mediante extensiones de dashboard de Einstein Discovery. Un requisito previo para ello es configurar el intercambio de recursos de origen cruzado (CORS) en la organización de Salesforce que aloja Tableau CRM e incluye el modelo y las predicciones que se van a utilizar.

Este procedimiento explica cómo un administrador de una organización de Salesforce.com haría esta configuración. Puede encontrar más información sobre CORS en la documentación de Salesforce, [Configurar la lista de admisión CORS de Salesforce](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Configure CORS para Einstein Discovery.

**Nota:** Este procedimiento documenta el proceso en Salesforce Lightning. Si está utilizando la interfaz tradicional, la navegación puede ser diferente, pero la configuración es la misma.

1. Inicie sesión en su cuenta de desarrollador de Salesforce.com, haga clic en su nombre de usuario en la parte superior derecha y seleccione Configurar.
    
    ![Un icono de engranaje con descripción emergente que dice Configuración.](/tableau/current/es-es/server-linux/es-es/Img/config_oauth_einstein_cxapp_setup.png)
2. En la columna de navegación izquierda, busque "cors" y seleccione CORS.
    
    ![Campo de búsqueda con CORS indicado como término de búsqueda y se muestra el resultado de la búsqueda de CORS.](/tableau/current/es-es/server-linux/es-es/Img/config_cors_einstein_search.png)
3. En CORS, en la sección Lista de orígenes permitidos, haga clic en Nuevo.
    
    ![Ventana de configuración de CORS con la lista de orígenes permitidos mostrada y un cursor sobre el botón Nuevo.](/tableau/current/es-es/server-linux/es-es/Img/config_cors_einstein_new.png)
4. En Edición de la lista de orígenes permitidos de CORS, escriba la dirección URL de Tableau Server, que comience por "https://".
    
    ![Ventana de configuración de CORS con un patrón de URL original ingresado y un cursor sobre el botón Guardar.](/tableau/current/es-es/server-linux/es-es/Img/config_cors_einstein_allow_list.png)
    
    Para obtener más información sobre el patrón de URL, consulte la documentación para desarrolladores de Salesforce: [https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Haga clic en Guardar.