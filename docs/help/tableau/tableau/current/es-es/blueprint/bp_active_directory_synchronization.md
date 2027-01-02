---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd2210ba01a6305e5603a863e029bdca0f7db2fb7724042dcb8952fc474394d7
title: Aprovisionamiento de usuarios y sincronización de grupos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc4ef9f3841f2fa36bf2d39710e825fc7ffc329b216615de352b558b4989f0ab
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Saltar al contenido principal](#main-content)

# Aprovisionamiento de usuarios y sincronización de grupos

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Si usa la autenticación de Active Directory, debe sincronizar todos los grupos de Active Directory regularmente. Puede hacerlo desde la pestaña General de la página Configuración del servidor. Si ejecuta Tableau Server en Linux, la comunicación externa con el directorio se configura y administra con un almacén de identidades LDAP. En el contexto de la sincronización de usuarios y grupos, Tableau Server configurado con el almacén de identidades LDAP es equivalente a Active Directory. Las funcionalidades de sincronización de Active Directory en Tableau Server funcionan sin inconvenientes con soluciones de directorio LDAP configuradas correctamente ([Windows](https://help.tableau.com/current/server/es-es/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/groups_globalsync.htm)).

## Tableau Cloud

Con el proveedor de identidad (IdP), puede automatizar la incorporación o eliminación de usuarios en Tableau Cloud, o de miembros en los grupos. La administración de usuarios del IdP de Tableau Cloud utiliza el estándar System for Cross-domain Identity Management (SCIM). Se trata de un estándar abierto que sirve para automatizar el intercambio de información de identidad de los usuarios. Actualmente, los IdP Okta y OneLogin son compatibles con el estándar SCIM. Para obtener más información, consulte [Automatizar el aprovisionamiento de usuarios y la sincronización de grupos mediante un proveedor de identidad externo](https://help.tableau.com/current/online/es-es/scim_config_online.htm).