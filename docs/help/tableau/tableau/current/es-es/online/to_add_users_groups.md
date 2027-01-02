---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ee9bf435ecb775f8be51bdce41e8851e64adef51bfebd11afc9af3c778a3c02
title: Crear un grupo y añadirle usuarios
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_add_users_groups.md
canonical_url: https://help.tableau.com/current/online/es-es/to_add_users_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a276fb4d371ee1c2250ced6db7bed7e5d5d9ccec3cf3930c58d064abe7f6039f
description: Create a group and add users to it on Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Crear un grupo y añadirle usuarios

Como administrador del sitio, puede organizar a los usuarios de Tableau Cloud en grupos para facilitar la administración de varios usuarios. Los usuarios (como administradores de sitios, propietarios de proyectos y propietarios de contenido) también pueden utilizar los grupos para aplicar reglas de permisos para el contenido de Tableau.

Los usuarios pueden pertenecer a varios grupos.

## Crear un grupo

1. En un sitio, haga clic en **Grupos** y luego en Nuevo grupo.
2. Escriba un nombre para el grupo.
    
    ![Nuevo formulario de grupo con opciones para el nombre del grupo, acceso a pedido y usuarios con licencia.](/tableau/current/es-es/online/es-es/Img/online_new_group.png)
3. Opcionalmente, siga uno de estos procedimientos o ambos:
    
    1. Si su sitio tiene licencia con el modelo basado en el uso de [de licencia basado en el uso de Análisis incorporado](https://help.tableau.com/current/online/es-es/license_product_keys.htm#embedding), seleccione la casilla de verificación Permitir acceso bajo demanda para habilitar la capacidad de acceso bajo demanda para insertar flujos de trabajo.
        
        Para obtener más información, consulte uno de los siguientes enlaces: [Acceso bajo demanda mediante aplicaciones conectadas con confianza directa](https://help.tableau.com/current/online/es-es/connected_apps_direct.htm#ondemand) o [Acceso bajo demanda mediante aplicaciones conectadas con confianza OAuth 2.0](https://help.tableau.com/current/online/es-es/connected_apps_eas.htm#ondemand).
    2. Seleccione Conceder rol al iniciar sesión y seleccione un rol en el sitio mínimo para el grupo. Para obtener más información, consulte [Conceder licencias al iniciar sesión](https://help.tableau.com/current/online/es-es/grant_role.htm).
4. Haga clic en Crear.

**Nota:** Cada usuario (excluidos los usuarios con acceso bajo demanda) agregado a un sitio de Tableau Cloud se convierte en miembro del grupo Todos los usuarios automáticamente. El grupo Todos los usuarios existe en todos los sitios de manera predeterminada. Este grupo no se puede eliminar, pero se pueden establecer permisos para el grupo.

## Agregar usuarios a un grupo (página Usuarios)

- En un sitio, haga clic en Usuarios.
- Seleccione los usuarios que quiera agregar al grupo y, a continuación, elija Acciones > Membresía de grupo.
    
    ![Una lista de usuarios con nombres para mostrar, dos de los cuales se seleccionan para formar parte de una acción grupal.](/tableau/current/es-es/online/es-es/Img/users7.png)
- Seleccione los grupos y haga clic en Guardar.

## Agregar usuarios a un grupo (página Grupos)

- En el panel de navegación izquierdo, haga clic en **Grupos** y, a continuación, haga clic en el nombre del grupo.
- En la página del grupo, haga clic en **Agregar usuarios**.
    
    ![Página de grupo que muestra el botón Agregar usuarios.](/tableau/current/es-es/online/es-es/Img/groups_addusers.png)
- Seleccione los usuarios que desea agregar y haga clic en **Agregar usuarios**.

![Pantalla Agregar usuarios con una casilla de verificación antes de cada nombre de usuario.](/tableau/current/es-es/online/es-es/Img/groups_addusers2.png)

## Pertenencia a grupos dinámicos mediante confirmaciones

A partir de junio de 2024 (Tableau 2024.2), si tiene configurada la autenticación OIDC o SAML o usa aplicaciones conectadas de Tableau o los tokens de acceso unificados (UAT) para integrar flujos de trabajo, podrá controlar dinámicamente la pertenencia al grupo mediante confirmaciones. Cuando se configura, en el tiempo de ejecución durante la autenticación del usuario, Tableau recibe la confirmación y luego evalúa la pertenencia en grupos y, por lo tanto, el contenido cuyos permisos dependen de esos grupos. Los usuarios se asignan al grupo en función de la confirmación y la pertenencia solo es efectiva mientras los usuarios hayan iniciado sesión.

El proceso para controlar dinámicamente la pertenencia del grupo a través de confirmaciones requiere 1) habilitar la configuración y 2) garantizar que las confirmaciones de pertenencia del grupo estén incluidas en las confirmaciones.

**Nota:** Los usuarios añadidos dinámicamente mediante confirmaciones no aparecen como usuarios en Tableau Cloud.

### Paso 1: activar la configuración

Por motivos de seguridad, la pertenencia a un grupo solo se valida en un flujo de trabajo de autenticación si la configuración del sitio está activada.

1. Inicie sesión en Tableau Cloud y vaya a Configuración > General.
2. En el encabezado Confirmaciones para pertenencia de grupo, seleccione la casilla de verificación Permitir confirmaciones de grupo para habilitar la pertenencia de grupo a través de confirmaciones SAML, OIDC o JWT.
    
    ![](/tableau/current/es-es/online/es-es/Img/abac_assertions_setting_cloud.png)
3. A continuación, seleccione la casilla de verificación del tipo de aserción aplicable para habilitarla.

Para obtener información sobre la configuración del sitio, consulte [Confirmaciones para la pertenencia de grupo](https://help.tableau.com/current/online/es-es/sites_add.htm#assertions).

### Paso 2: asegurarse de que las confirmaciones de pertenencia al grupo estén incluidas en la confirmación

Se deben incluir dos reclamos de pertenencia de grupo personalizados en la confirmación OIDC, SAML o JWT respectiva (usando las aplicaciones conecadas de Tableau o los tokens de acceso unificados) para especificar la pertenencia de grupo. Los dos reclamos de pertenencia de grupo personalizado son:

- Grupo: `https://tableau.com/groups`
- Nombres de grupos. Estos nombres deben coincidir con los nombres de los grupos locales en Tableau Cloud exactamente.

**Nota:** Los conjuntos de grupos no se pueden confirmar.

Para ver ejemplos de confirmaciones, consulte una de las siguientes secciones:

- [Pertenencia a grupos dinámicos en reclamaciones OIDC](https://help.tableau.com/current/online/es-es/openid_auth.htm#assertions)
- [Pertenencia a grupos dinámicos mediante confirmaciones SAML](https://help.tableau.com/current/online/es-es/saml_online_requ.htm#assertions)
- Aplicaciones conectadas: confianza directa: [Ejemplos de JWT](https://help.tableau.com/current/online/es-es/connected_apps_direct.htm#example)
- Aplicaciones conectadas: confianza en OAuth 2.0: [Paso 1: Antes de comenzar](https://help.tableau.com/current/online/es-es/connected_apps_eas.htm#jwt)