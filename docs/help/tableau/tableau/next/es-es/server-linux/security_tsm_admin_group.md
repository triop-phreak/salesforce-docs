---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2cd6820e20b060295575b17eda68d7424f3a49cde64cfd366e21a0ada619a59
title: Configurar un grupo de administración de TSM personalizado
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b92c5803e17bde15b176fefb829b8ac49191bf58b3edb2472c01e84dba5192d
description: Configure a custom TSM administration group on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Configurar un grupo de administración de TSM personalizado

En este tema se describe cómo configurar un grupo de administración de TSM personalizado.

De forma predeterminada, el proceso de instalación de Tableau Server crea un grupo denominado `tsmadmin`. Los usuarios de este grupo están autorizados como administradores de TSM. Puede cambiar el grupo predeterminado durante la instalación. Consulte [Resultado de ayuda para el script initialize-tsm](https://help.tableau.com/v0.0/server-linux/es-es/initialize_tsm-h.htm).

Si ya ha instalado Tableau Server y desea cambiar el grupo utilizado para la administración de TSM, siga el procedimiento descrito en este tema.

Puede configurar Tableau Server para que utilice un grupo arbitrario como un grupo de administración de TSM personalizado. Una vez configurado, cualquier usuario que forme parte del grupo personalizado podrá administrar TSM.

## Paso 1: crear el grupo nuevo

Cree un grupo nuevo en el equipo. No cambie los permisos del grupo predeterminado tal y como lo ha creado Linux.

## Paso 2: configurar Tableau Server

El nombre del grupo de administración de TSM personalizado se guarda en la clave de configuración `tsm.authorized.groups`. Si desea especificar un nombre de grupo (que no sea `tsmadmin`), deberá actualizar la clave de configuración `tsm.authorized.groups` y, a continuación, reiniciar Tableau Server.

Use el comando tsm configuration set para configurar el valor del nombre de grupo. Por ejemplo, para cambiar el nombre del grupo de administración de TSM a `myadmingroup`, ejecute los siguientes comandos:

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Notas**

- Al establecer la clave de configuración `tsm.authorized.groups`, se sobrescribe cualquier valor guardado en esa clave.
- Si tiene usuarios en el grupo existente `tsmadmin` y sobrescribe la clave de configuración `tsm.authorized.groups` con un valor nuevo, los usuarios del grupo `tsmadmin` ya no tendrán autorización para acceder a TSM.
- Puede especificar varios grupos incluyendo una lista separada por comas de nombres de grupo como valor.

## Paso 3: añadir usuarios al grupo nuevo

Una vez que haya terminado de configurar `tsm.authorized.groups`, cualquier usuario de los nuevos grupos que haya especificado tendrá derechos administrativos completos de TSM en Tableau Server.