---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e0f55cc65002cc1885657d215f9657353e8ea3fe32ae30299d83e4d255d7325
title: Crear un grupo local
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/groups_create_local.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/groups_create_local.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43884b5fe5321c195d42de84ebc194a3782c844c1cc4e3f978662016686e2cbd
description: Create a local group and optionally grant a minimum site role on sign in.
---
[Saltar al contenido principal](#main-content)

# Crear un grupo local

Los grupos locales se crean mediante el sistema de administración de usuarios internos de Tableau Server. Después de crear un grupo, puede agregar y quitar usuarios, así como establecer un rol en el sitio mínimo para concedérselo a los usuarios del grupo cuando inicien sesión.

1. En un sitio, haga clic en **Grupos** y luego en Grupo local.
    
    ![Cuadro de diálogo para crear un nuevo grupo local o de Active Directory.](/tableau/current/es-es/server-linux/es-es/Img/grantrole_atgroup.png)
2. Escriba un nombre para el grupo.
3. Para establecer un rol en el sitio mínimo para el grupo, seleccione Conceder rol en el sitio al iniciar sesión y seleccione un rol en el sitio mínimo en la lista desplegable.
    
    ![Formulario de creación de nuevo grupo local.](/tableau/current/es-es/server-linux/es-es/Img/grant_localgroup.png)
4. Haga clic en Crear.

## Pertenencia a grupos dinámicos mediante confirmaciones

A partir de Tableau Server 2024.2, si tiene configurada la autenticación SAML o usa aplicaciones conectadas de Tableau para integrar flujos de trabajo, puede controlar dinámicamente la pertenencia del grupo mediante confirmaciones. Cuando se configura, en el tiempo de ejecución durante la autenticación del usuario, Tableau recibe la confirmación y luego evalúa la pertenencia en grupos y, por lo tanto, el contenido cuyos permisos dependen de esos grupos. Los usuarios se asignan al grupo en función de la confirmación y la pertenencia solo es efectiva mientras los usuarios hayan iniciado sesión.

El proceso para controlar dinámicamente la pertenencia del grupo a través de confirmaciones requiere 1) habilitar la configuración y 2) garantizar que las confirmaciones de pertenencia del grupo estén incluidas en las confirmaciones.

**Nota:** Los usuarios añadidos dinámicamente mediante confirmaciones no aparecen como usuarios en Tableau Server.

### Paso 1: activar la configuración

Esta capacidad tiene dos configuraciones, una configuración para todo el servidor y una configuración a nivel de sitio. La configuración a nivel de sitio solo se puede activar si primero se ha habilitado la configuración a nivel de servidor. Considere activar la configuración a nivel de sitio si tiene SAML del sitio o aplicaciones conectadas configuradas.

Por motivos de seguridad, la pertenencia a un grupo solo se valida en un flujo de trabajo de autenticación si la configuración está activada.

1. Inicie sesión en Tableau Server y vaya a la página Configuración.
    
    **Nota:** Para un servidor multisitio, navegue hasta la página Configuración de todos los sitios.
2. En el encabezado Confirmaciones para pertenencia de grupo, seleccione la casilla de verificación Permitir confirmaciones de grupo para habilitar la pertenencia de grupo a través de confirmaciones SAML o JWT.
    
    ![](/tableau/current/es-es/server-linux/es-es/Img/abac_assertions_setting_server.png)
3. (Opcional) Si tiene SAML del sitio o aplicaciones conectadas configuradas a nivel de sitio, haga lo siguiente:
    
    1. Navegue hasta el sitio, vaya a la página Configuración y luego, en el encabezado Confirmaciones para pertenencia de grupo, seleccione la casilla de verificación Permitir confirmaciones de grupo para habilitar la pertenencia de grupo a través de confirmaciones SAML o JWT.
    2. Seleccione la casilla de verificación del tipo de aserción aplicable para habilitarla.

Para obtener más información sobre la configuración, consulte uno de los siguientes temas:

- En todo el servidor: [Configuración de Server (general y de personalización)](https://help.tableau.com/current/server-linux/es-es/maintenance_set.htm)
- Nivel de sitio: [Referencia de configuración del sitio](https://help.tableau.com/current/server-linux/es-es/sites_add.htm)

### Paso 2: asegurarse de que las confirmaciones de pertenencia al grupo estén incluidas en la confirmación

Se deben incluir dos reclamos de pertenencia de grupo personalizados en la confirmación SAML, OIDC o JWT respectiva para especificar la pertenencia de grupo. Los dos reclamos de pertenencia de grupo personalizado son:

- Grupo: `https://tableau.com/groups`
- Nombres de grupo: estos nombres deben coincidir con los nombres de grupos locales en Tableau Server exactamente.

Para ver ejemplos de confirmaciones, consulte una de las siguientes secciones:

- [Pertenencia a grupos dinámicos mediante confirmaciones SAML](https://help.tableau.com/current/server-linux/es-es/saml_requ.htm#assertions)
- Aplicaciones conectadas: confianza directa: [Ejemplos de JWT](https://help.tableau.com/current/server-linux/es-es/connected_apps_direct.htm#example)