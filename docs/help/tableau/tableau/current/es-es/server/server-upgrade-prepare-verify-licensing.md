---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67505f0de990f567d697f2bb13860e11715e65732ad6435e190b9eb19294750a
title: "Actualización de Server: Comprobar el estado de la licencia"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server/es-es/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 121c1d4c04cc1d6f0143af72e18fefe6fe0d5ad0bd8e3ed09118aafe8e00d18e
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Saltar al contenido principal](#main-content)

# Actualización de Server: Comprobar el estado de la licencia

Antes de actualizar Tableau Server, revise las claves de producto que están instaladas actualmente y compárelas con las claves de producto, la expiración del mantenimiento y las fechas de expiración de la licencia que se enumeran en el Portal del cliente de Tableau.

Es importante que todas las fechas de expiración y finalización asociadas con las claves de producto estén actualizadas antes de llevar a cabo la actualización.

**Paso 1: Ver información de expiración de la licencia**.

Ejecute el siguiente comando para ver todas las licencias instaladas de Tableau Server:

tsm licenses list

El comando [tsm licenses list](https://help.tableau.com/current/server/es-es/cli_licenses_tsm.htm#TSMLicenseList) devuelve todas las licencias, cada una con una serie de campos. Para la actualización, debe tomar nota de dos campos:

- Para cada licencia de duración limitada, anote la fecha del campo LIC EXP. LIC EXP muestra la fecha de expiración de la licencia y en la que Tableau Server dejará de funcionar.
- Para cada clave perpetua heredada, anote el campo MAINT EXP. MAINT EXP muestra la fecha de expiración del contrato de mantenimiento de la implementación de Tableau Server.

Paso 2: Compare las fechas de expiración de la licencia de TSM con sus licencias en el [Portal del cliente de Tableau](http://customer.tableausoftware.com/).

**Paso 3: Si es necesario, actualice las licencias**.

Si la fecha de mantenimiento de TSM no está actualizada o la fecha de expiración se alcanzará pronto o no es la misma que la fecha que aparece en el Portal del cliente de Tableau, actualice la licencia.

Para actualizar la licencia:

1. Si el equipo en el que está ejecutando Tableau Server está configurado para conectarse a Internet mediante un proxy de reenvío, siga el procedimiento del apartado [Configurar operaciones de clave de producto con proxy de reenvío](https://help.tableau.com/current/server/es-es/activate_proxy.htm) antes de continuar.
2. Abra TSM en un navegador:
    
    http://<nombre-equipo-tsm>:8850
3. Haga clic en **Configuración** y Licencias y, luego, en Actualizar todo:
    
    ![Página de configuración de licencias que muestra una lista de licencias de Tableau Server y sus fechas de vencimiento.](/tableau/current/es-es/server/es-es/Img/licensing.png)

Si esto no actualiza la fecha de mantenimiento de expiración, pero el Portal del cliente de Tableau muestra fechas de finalización más actuales, póngase en contacto con el equipo de [soporte técnico de Tableau](http://www.tableau.com/es-es/support/request).

La reactivación de la clave de producto formará parte del proceso de actualización.

Continuar con [Actualización de Server: Comprobar cuentas](https://help.tableau.com/current/server/es-es/server-upgrade-prepare-verify-accounts.htm).