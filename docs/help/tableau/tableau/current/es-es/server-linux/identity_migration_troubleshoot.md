---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1703927acae21dd96145685224bde1852223c54f43251e0b3cbf187527c77e03
title: Solucionar problemas con la migración de identidades
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/identity_migration_troubleshoot.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/identity_migration_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8613f5bd5ef9a988121fe22fddbbe47a0930ec23bb635e777710ffce3ac250f
description: Troubleshoot identity migration issues such as backup restore failures.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas con la migración de identidades

## No se puede restaurar la copia de seguridad

Después de actualizar a una versión de Tableau Server que utiliza el Servicio de identidad como esquema predeterminado (versión 2022.1-2022.1.7, 2022.3-2022.3.9 y 2023.1-2023.15), restaurar una copia de seguridad de Tableau Server puede provocar el siguiente error:

_"La copia de seguridad no se puede restaurar porque Tableau Server usa las nuevas tablas del servicio de identidad de forma predeterminada"._

Este problema puede producirse cuando Tableau Server necesita ejecutar la migración de identidades, que es un proceso necesario para rellenar el servicio de identidad. El servicio de identidad es un esquema de identidades que se introdujo en varias versiones de Tableau Server, a partir de la 2022.1, y que se utiliza para aprovisionar y autenticar usuarios. Para evitar posibles problemas, el proceso de restauración no puede continuar cuando Tableau Server detecta que la copia de seguridad de Tableau Server usa un esquema de identidades diferente al de la versión que se está restaurando.

Para resolver este problema, realice los siguientes pasos.

**Importante:** El procedimiento que se describe a continuación solo se aplica si está ejecutando las versiones 2022.1.0-2022.1.7, 2022.3.0-2022.3.9 y 2023.1.0-2023.15 de Tableau Server.

### Paso 1: Habilitar `legacy-identity-mode` y restaurar la copia de seguridad

1. Abra un símbolo del sistema como administrador en el nodo inicial (nodo en el que esté instalado TSM).
2. Configure Tableau Server 2022.1 (o versiones posteriores) para usar el modo de almacenamiento de identidades heredado al ejecutar los siguientes comandos:
    
    ```
    tsm authentication legacy-identity-mode enable
    tsm pending-changes apply
    ```
    
    Tableau Server debe usar el modo de almacenamiento de identidades heredado para completar el servicio de identidad. Para obtener más información sobre el comando TSM, consulte [`tsm authentication legacy-identity-mode`](https://help.tableau.com/current/server-linux/es-es/cli_authentication_tsm.htm#tsm_identity_mig_legacy).
3. Restaure la copia de seguridad nuevamente para permitir que la migración se inicie al ejecutar los siguientes comandos:
    
    ```
    tsm maintenance restore --file <file_name>
    tsm start
    ```
    
    **Importante:** después de restaurar la copia de seguridad, la migración completa el servicio de identidad con información de identidades. Para obtener información general acerca de cómo restaurar una copia de seguridad, consulte [Restaurar a partir de una copia de seguridad](https://help.tableau.com/current/server-linux/es-es/db_restore.htm).

### Paso 2: Validar y completar la migración de identidades

1. Inicie sesión en Tableau Server como administrador.
2. En el panel de navegación izquierdo, seleccione Usuarios (o Todos los sitios > Usuarios para un Tableau Server de varios sitios) y luego haga clic en la página Migración de identidad para verificar que la migración haya comenzado.
    
    Puede supervisar y administrar su progreso mediante la página de migración de identidad dedicada disponible en la página de usuarios de Tableau Server. Para obtener más información, consulte [Administrar la migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_manage.htm).
3. Resuelva o reconozca todos los conflictos de identidad como se describe en [Resolver conflictos de migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_conflicts.htm) para que la pestaña Todos los errores muestre "0" como en la imagen a continuación.
    
    ![Resumen de migración de identidad que muestra cero errores.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_failures_acknowledge.png)
4. Aplique _una_ de las siguientes opciones:
    
    - Para ejecutar el trabajo de migración de identidad ahora, junto al encabezado Descripción general de la migración, haga clic en la flecha desplegable Editar programa y luego seleccione Ejecutar ahora.
        
        ![Menú desplegable para editar el programa de migración con opciones para deshabilitar o ejecutar ahora.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_overview_runnow.png)
    - Como alternativa, puede esperar a que se ejecute el trabajo de migración durante la próxima hora programada.
5. Una vez completada la migración, desde la página Migración de identidad, valide que la Descripción general de la migración muestre 100 % completa.
    
    ![Barra de progreso de migración de identidades que indica que se completó el 100 %.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_complete.png)

### Paso 3: Configurar Tableau Server para usar el servicio de identidad

1. Abra un símbolo del sistema como administrador en el nodo inicial (nodo en el que esté instalado TSM).
2. Ejecute los comandos siguientes:
    
    ```
    tsm authentication legacy-identity-mode disable
    tsm pending-changes apply
    ```
    
    **Nota:** Después de ejecutar los comandos anteriores, la página Migración de identidad dedicada se elimina y ya no se puede acceder a ella. Se puede acceder a la página solo cuando `tsm authentication legacy-identity-mode` está habilitado.

Una vez que Tableau Server está configurado para usar el servicio de identidad, cuando los usuarios inician sesión en Tableau Server, Tableau Server busca sus identidades de usuario usando sus identificadores en el almacén de identidades configurado. A partir de los identificadores, se devuelven los identificadores únicos universales (UUID) y se usan para hacer coincidir las identidades de usuario existentes de Tableau Server. Este proceso luego genera sesiones para los usuarios y completa el flujo de trabajo de autenticación.

### Paso 4: Asegurarse de que las agrupaciones de identidades estén habilitadas

1. Ejecute los comandos siguientes:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Nota:** La ejecución de estos comandos provoca que Tableau Server se reinicie.

## "Error inesperado" en la página Migración de identidades

Después de resolver o reconocer todas las identidades de usuario de la página Migración de identidades, verá un mensaje de "Error inesperado". Este mensaje puede mostrarse cuando ha intentado resolver o confirmar más de 1000 identidades de usuario a la vez.

Para resolver este problema, seleccione y resuelva o confirme 1000 o menos identidades de usuario y vuelva a intentarlo.

Para obtener más información sobre la administración de conflictos de identidades, consulte [Resolver conflictos de migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_conflicts.htm).

## El progreso de la migración parece no responder o está atascado

Si el estado de la migración o la barra de progreso de la migración no responden o están atascados, confirme que ha resuelto y reconocido todos los conflictos de usuario en Errores de migración.

![La barra de progreso de migración de identidades se quedó atascada en el 37 % de finalización.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_overview_stuck.png)

Para resolver este problema, asegúrese de que todos los conflictos se resuelvan y reconozcan seleccionando una o más identidades de usuarios en la pestaña Todos los errores y haciendo clic en Reconocer en el menú desplegable Acciones. Realice esta tarea hasta que la pestaña Todos los errores muestre "0". Para obtener más información sobre la administración de conflictos de identidades, consulte [Resolver conflictos de migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_conflicts.htm).

![Comparación de dos resúmenes de errores de migración.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_complete_compare.png)

**Nota:** Una vez resueltos o atendidos todos los conflictos de identidad, los trabajos de migración deben ejecutarse antes de que pueda habilitar el servicio de identidad para Tableau Server. Puede ejecutar los trabajos de migración ahora haciendo clic en la flecha desplegable Editar programación junto al encabezado Descripción general de la migración y luego seleccionando Ejecutar ahora. Cuando la descripción general de la migración muestre 100 % completa, puede configurar Tableau Server para usar el servicio de identidad. Para obtener más información, consulte [Paso 3: Iniciar la migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration.htm#step3).

## La ventana emergente “Migración de identidades en progreso” persiste

La notificación “Migración de identidades en progreso” persiste a pesar de completar la migración de identidades porque el servicio de identidad todavía no se ha habilitado. Para completar la migración de identidades, el servicio de identidad debe estar habilitado en [Paso 4: Completar la migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration.htm#step4) para que Tableau Server pueda utilizar la estructura de identidad que habilita la capacidad de grupos de identidades.

## Desaparece la página de migración de identidad

Cuando se completa la migración de identidad y Tableau Server está configurado para usar el servicio de identidad, la página de migración de identidad dedicada se elimina y ya no se puede acceder a ella. La página Migración de identidades es necesaria solo para la migración de identidades o cuando `tsm authentication legacy-identity-mode` está habilitado.

## Los usuarios no pueden iniciar sesión

Una vez completada la migración de identidades y habilitado el servicio de identidad, algunos usuarios no pueden iniciar sesión en Tableau Server. En la mayoría de los casos, este problema les sucede a usuarios cuyas identidades tuvieron conflictos y posteriormente fueron **Confirmadas** durante la migración de identidades. Las identidades de los usuarios que se confirmaron no se migran al servicio de identidad y posteriormente se ignoran durante las sincronizaciones de grupos de Active Directory (AD) o LDAP en el futuro.

Si los usuarios asociados con esas identidades de usuario confirmadas requieren acceso a Tableau Server de nuevo, agregue manualmente los usuarios a Tableau Server. Una vez que los usuarios se agregan manualmente, las sincronizaciones posteriores de grupos de AD o LDAP reconocen las identidades de los usuarios y se sincronizan como se esperaba.

## Revertir la migración de identidades

Si hay problemas que usted crea que los causa el servicio de identidad, como que ciertos usuarios no puedan iniciar sesión en Tableau Server, puede usar el comando [`tsm authentication legacy-identity-mode`](https://help.tableau.com/current/server-linux/es-es/cli_authentication_tsm.htm#tsm_identity_mig_legacy) para volver a usar el modo de almacenamiento de identidades heredado. Después de la reversión, tanto los nuevos usuarios que se agregaron después de la migración de identidades como los usuarios que solo podían iniciar sesión en Tableau Server antes de la migración pueden iniciar sesión en Tableau Server sin ningún problema.

Después de revertir el servicio de identidad al modo de almacenamiento de identidades heredado, puede usar la página Migración de identidades para ejecutar la migración de las identidades de usuario problemáticas. Para obtener más información sobre la administración de conflictos de identidades, consulte [Resolver conflictos de migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_conflicts.htm).