---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 338057078eb7e1ef9467d370c1df601d76896d5471a42cf27e75aeff5379cb81
title: Añadir usuarios a un grupo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2e6bc6dacf6244ac60406542c7468895b84688427eca508052a3ba188e0df58
description: Add users to a group on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Añadir usuarios a un grupo

Puede organizar a los usuarios de Tableau Server en grupos para facilitar la administración de varios usuarios. Puede crear grupos en el servidor o importarlos desde Active Directory.

Si administra usuarios con un [Almacén de identidades externo](https://help.tableau.com/current/server-linux/es-es/plan_identity_store.htm#external), como Active Directory, agregue usuarios a un grupo a través del propio almacén de identidades externo. Una vez que los usuarios se agregan a un grupo en el almacén de identidades externo, Tableau Server puede actualizar esos usuarios sincronizando el grupo de usuarios en el almacén de identidades externo con el grupo de usuarios en Tableau Server.

Por ejemplo, para mantener actualizada la membresía del grupo de Active Directory, le recomendamos que revise lo siguiente:

- Los administradores de sitio pueden sincronizar los grupos seleccionados en un sitio bajo demanda. Para obtener más información, consulte [Sincronizar grupos de Active Directory en un sitio](https://help.tableau.com/current/server-linux/es-es/groups_create_adsync.htm).
- Los administradores de servidor pueden sincronizar todos los grupos de Active Directory en el servidor según un programa o bajo demanda. Para obtener más información, consulte [Sincronizar todos los grupos de Active Directory del servidor](https://help.tableau.com/current/server-linux/es-es/groups_globalsync.htm).

**Notas:**

- En el contexto de la sincronización de usuarios y grupos, Tableau Server configurado con el almacén de identidades de LDAP equivale a Active Directory. Las características de sincronización de Active Directory funcionan perfectamente en Tableau Server con las soluciones de directorio de LDAP debidamente configuradas. Cuando los grupos de identidades están configurados, no puede agregar grupos a un grupo de identidades.
- No se permite agregar grupos a un [grupo de identidades](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm). Solo se pueden agregar usuarios individuales a un grupo de identidades.

Si administra usuarios con un [Almacén de identidades local](https://help.tableau.com/current/server-linux/es-es/plan_identity_store.htm#local), utilice los procedimientos que se describen a continuación para agregar usuarios a un grupo.

Para añadir un usuario a un grupo, este debe existir.

## Agregar usuarios a un grupo (página Usuarios)

1. En un sitio, haga clic en **Usuarios**.
2. Seleccione los usuarios que quiera añadir a un grupo y, a continuación, haga clic en **Acciones** > Pertenencia a grupos.
    
    ![Una lista de usuarios con nombres para mostrar, dos de los cuales se seleccionan para formar parte de una acción grupal.](/tableau/current/es-es/server-linux/es-es/Img/users7.png)
3. En el cuadro de diálogo Pertenencia a grupos, seleccione los grupos y luego haga clic en **Guardar**.

## Agregar usuarios a un grupo (página Grupos)

1. En un sitio, haga clic en **Grupos** y luego en el nombre del grupo.
    
    ![Una lista de grupos con casillas de verificación para seleccionar.](/tableau/current/es-es/server-linux/es-es/Img/groups_addusers_group.png)
2. En la página del grupo, haga clic en **Agregar usuarios**.
    
    ![Página de grupo que muestra el botón Agregar usuarios.](/tableau/current/es-es/server-linux/es-es/Img/groups_addusers.png)
3. En el cuadro de diálogo Agregar usuarios, seleccione los usuarios que desea agregar y haga clic en **Agregar usuarios**.