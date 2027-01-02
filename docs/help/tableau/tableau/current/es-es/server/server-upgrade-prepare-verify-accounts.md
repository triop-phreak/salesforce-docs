---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43e2b82110a91702c9fba1358266dd381876bcbda047756619e3fe40125f93ca
title: "Actualización de Server: Comprobar cuentas"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/es-es/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 699012a755a1f8491a87b3b770fdc3b6f819498a3b654c74d2ea7b41daca84d7
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de Server: Comprobar cuentas

Antes de actualizar Tableau Server, compruebe que tiene contraseñas para dos cuentas:

- Una cuenta miembro del grupo de administradores local: la cuenta que use para instalar Tableau Server debe pertenecer al grupo de administradores local.
- Cuenta de servicio Ejecutar como: si su organización utiliza Active Directory como almacén de identidades o si ha configurado Tableau Server para conectarse a fuentes de datos en Active Directory, es recomendable mantener las credenciales de la cuenta de servicio Ejecutar como a mano al ejecutar la actualización.

El programa de instalación de Tableau Server no modificará los permisos de directorio existentes durante el proceso de actualización. Es una práctica recomendada comprobar cualquier configuración de permisos no predeterminada antes de ejecutar la instalación:

- Si ha instalado Tableau Server en una unidad no predeterminada (normalmente se hace en la unidad predeterminada `C:\Program Files`), compruebe que los permisos de la cuenta de servicio Ejecutar como son compatibles con los permisos necesarios especificados en [Instalación en una ubicación no predeterminada](https://help.tableau.com/current/server/es-es/runas_confirm_read_ex.htm#Installi).
- Además, si tiene permisos restringidos en el equipo que ejecuta Tableau Server, compruebe que esos permisos son compatibles con los permisos de directorio necesarios especificados en [Cuentas y permisos de Windows](https://help.tableau.com/current/server/es-es/security_windows_accounts_perms.htm).

Continuar con [Actualización de Server: Copia de seguridad de Tableau Server.](https://help.tableau.com/current/server/es-es/server-upgrade-prepare-backup.htm).