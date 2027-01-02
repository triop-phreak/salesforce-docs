---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8850ed848f3788f4af57beb27e7b8d94ed2b4bfe8f24768b5ddcac65ee6d5340
title: Resolver conflictos de migración de identidades
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/identity_migration_conflicts.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/identity_migration_conflicts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b195a71a7c302f1e257192a1843e2f88356ee77f7ea37ee40a995f34d6ccc4b
description: Resolve identity conflicts that block the Tableau Server identity migration.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Resolver conflictos de migración de identidades

Durante la migración de identidades, Tableau Server puede encontrar ciertas identidades de usuario que no se pueden migrar para usar el servicio de identidad. Cuando las identidades de los usuarios no se pueden migrar, se convierten en conflictos de identidades que requieren que usted, el administrador, los resuelva manualmente.

Para asegurarse de que las identidades de los usuarios se migren correctamente, debe resolver o abordar todos los conflictos de identidades antes de que la migración pueda completarse mediante la página Migración de identidades dedicada.

## Paso 1: Resolver conflictos de identidades

Puede resolver los conflictos de identidades de varias formas según el tipo de conflicto. Independientemente del tipo de conflicto, todas las identidades de usuario deben resolverse o abordarse antes de que pueda continuar con el [Paso 2](#step2) a continuación y antes de que se complete el proceso de migración de identidades.

Cuando se producen conflictos de identidades, la migración de identidades agrupará los conflictos en tipos. Estos tipos ayudan a reducir el motivo por el cual la migración no puede migrar la identidad del usuario automáticamente.

Hay algunas razones por las que pueden ocurrir conflictos de identidades. Por ejemplo, es posible que vea un conflicto de identidad cuando la migración haya identificado a un usuario de Tableau Server que coincide con más de una identidad de usuario en el almacén de identidades externo.

Cuando se identifican conflictos de identidades, puede abordarlos mediante una de las siguientes opciones:

- **Reintentar migración**: esta opción vuelve a colocar las identidades de usuario seleccionadas en la cola para volver a migrarlas. Después de que los trabajos de migración se vuelvan a ejecutar, es posible que los conflictos de identidades se resuelvan por sí solos, que se produzcan de nuevo los conflictos originales o que se produzcan nuevos conflictos.
- **Confirmar**: esta opción mueve las identidades de usuario seleccionadas a la pestaña Confirmar. Cuando se reconocen las identidades de los usuarios, se comprende que 1) esos usuarios no tienen identidades de usuario coincidentes en un almacén de identidades y, por lo tanto, no se migrarán, y 2) esos usuarios no podrán iniciar sesión en Tableau Server después de habilitar el servicio de identidad en el [Paso 3](#step3) a continuación.
- **Reevaluar**: cuando los conflictos ya se han reconocido, en la pestaña Confirmar, esta opción mueve las identidades de usuario seleccionadas de nuevo a su estado de conflicto. Esta opción le brinda la oportunidad de ver el conflicto original, resolverlo o reconocer el conflicto de identidad nuevamente.

### Referencia rápida: conflictos de identidades

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Tipo de conflicto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Se aplica a la configuración</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Motivo del conflicto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;font-weight: bold;">Acción</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos los errores</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esta pestaña agrupa todos los conflictos de identidades categorizados en las pestañas Sin coincidencias, Ambiguo, Duplicado, No local y Desconocido.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reintentar migración o confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No hay coincidencias</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Las identidades de los usuarios no tienen usuarios coincidentes en el almacén de identidades externo.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reintentar migración o confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ambiguo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Para las identidades de usuario especificadas, hay más de una coincidencia posible en el almacén de identidades externo.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vuelva a intentar la migración, reconozca o seleccione una de las identidades de usuario sugeridas</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Duplicado</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Se han creado dos identidades de usuario mediante una cuenta de AD. Este es un artefacto de la funcionalidad heredada que no se admite en el servicio de identidad.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reintentar migración o confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Identidades de usuario que están asociadas con un almacén de identidades que no es local. Este conflicto se produce porque se han realizado cambios manuales que no son compatibles.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reintentar migración o confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Desconocido</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Este conflicto puede indicar un error interno en Tableau Server o un conflicto de identidades provocado por un motivo que no figura en esta tabla.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reintentar migración o confirmar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Confirmar</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Todos</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Esta pestaña agrupa todas las identidades de usuario que no se migrarán. Esos usuarios no podrán iniciar sesión en Tableau&nbsp;Server después de que Tableau&nbsp;Server esté configurado para usar el servicio de identidad.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Reintentar migración o confirmar</td></tr></tbody></table>

Para resolver el conflicto, realice los siguientes pasos.

1. Inicie sesión en Tableau Server como administrador.
2. En el panel de navegación izquierdo, seleccione Usuarios (o Todos los sitios > Usuarios para un Tableau Server de varios sitios) y luego haga clic en la página Migración de identidad.

1. Seleccione una o más identidades de usuario en la pestaña Todos los errores o en una de las pestañas específicas del conflicto.
2. En el menú desplegable Acciones, haga clic en Reintentar migración o Confirmar.
    
    Si selecciona "Reintentar migración", las identidades de usuario pueden generar diferentes tipos de conflicto. En este caso, aborde los conflictos según sea necesario hasta que la pestaña Todos los errores muestre "0" como en la imagen a continuación.
    
    ![Resumen de migración de identidad que muestra cero errores.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_failures_acknowledge.png)
    
    **Nota:** Las identidades de usuario reconocidas se ignoran en las sincronizaciones de grupos de Active Directory (AD) y LDAP en el futuro. Si los usuarios asociados con estas identidades de usuarios requieren acceso a Tableau Server en un momento posterior, consulte [Solucionar problemas con la migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_troubleshoot.htm#acknowledged) para obtener más información.

## Paso 2: Complete la migración de identidades

Para completar la migración de identidades, además de resolver o abordar todos los conflictos de identidades, todos los trabajos de migración deben ejecutarse antes de que pueda habilitar el servicio de identidad para Tableau Server.

1. Aplique _una_ de las siguientes opciones:
    
    - Para ejecutar los trabajos de migración de identidades ahora, junto al encabezado Descripción general de la migración, haga clic en la flecha desplegable Editar programa y luego seleccione Ejecutar ahora.
        
        ![Menú desplegable para editar el programa de migración con opciones para deshabilitar o ejecutar ahora.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_overview_runnow.png)
    - Como alternativa, puede esperar a que se ejecute la migración durante la próxima hora programada.
2. En la página Migración de identidades, valide que la Descripción general de la migración muestre el 100 % completado.
    
    ![Barra de progreso de migración de identidades que indica que se completó el 100 %.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_complete.png)

## Paso 3: Configure Tableau Server para usar el servicio de identidad

Una vez completada la migración de identidades, configure Tableau Server para usar el servicio de identidad a fin de garantizar una estructura de identidades más segura e inmutable para el proceso de autenticación y aprovisionamiento de usuarios.

1. Abra un símbolo del sistema como administrador en el nodo inicial (nodo en el que esté instalado TSM).
2. Ejecute los siguientes comandos según la versión de Tableau Server que esté ejecutando:
    
    - Para las versiones 2022.1.8 (y posteriores), 2022.3.10 (y posteriores), 2023.1.6 (y posteriores) y posteriores de Tableau Server:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - Para las versiones de Tableau Server 2022.1-2022.1.7, 2022.3-2022.3.9 o 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Nota:** Después de ejecutar uno de los comandos anteriores, la página Migración de identidad dedicada se elimina y ya no se puede acceder a ella. Se puede acceder a la página solo cuando `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` es `true` o `tsm authentication legacy-identity-mode` está habilitado.

Una vez que Tableau Server está configurado para usar el servicio de identidad, cuando los usuarios inician sesión en Tableau Server, Tableau Server busca sus identidades de usuario usando sus identificadores en el almacén de identidades configurado. A partir de los identificadores, se devuelven los identificadores únicos universales (UUID) y se usan para hacer coincidir las identidades de usuario existentes de Tableau Server. Este proceso luego genera sesiones para los usuarios y completa el flujo de trabajo de autenticación.

## Paso 4: Asegurarse de que las agrupaciones de identidades estén habilitadas

1. Ejecute los comandos siguientes:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Nota:** La ejecución de estos comandos provoca que Tableau Server se reinicie.