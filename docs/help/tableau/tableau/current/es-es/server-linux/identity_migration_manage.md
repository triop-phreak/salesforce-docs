---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fc9554407629baeeb2632e02e445ac1eeaa1014c46781f7df11cc85e27cee4e
title: Administrar la migración de identidades
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bbf1747035e81c3117928740cbc5f33637811229a65dbbcdcc565628daa1093
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Administrar la migración de identidades

Como administrador, puede supervisar y administrar la migración de identidades, incluso cambiar cuándo se ejecutan los trabajos de migración, a través de la página dedicada Migración de identidades disponible en la página Usuarios de Tableau Server. Esta página estará disponible todo el tiempo que dure el proceso de migración.

![Página de descripción general de migración de identidad.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_main.png)

Los trabajos de migración están diseñados para ejecutarse en segundo plano sin interrumpir ni interferir con el uso de Tableau Server. Sin embargo, si es necesario, puede realizar ajustes que afectan la frecuencia con la que se ejecutan los trabajos de migración, cuándo se ejecutan los trabajos de migración y cuánto tiempo pueden ejecutarse los trabajos de migración.

Por lo general, la migración puede tardar entre 3 minutos y 10 días, según el tamaño de la implementación de Tableau Server y cualquier cambio en la configuración predeterminada que realice durante la migración. Por ejemplo, si tiene 10 000 usuarios, la migración puede tardar unos 30 minutos.

**Nota:** mientras se ejecutan los trabajos de migración, todas las funciones de autenticación y relacionadas con el usuario funcionan con normalidad.

## Administrar trabajos de migración de identidades

Puede administrar los siguientes aspectos de la migración de identidades.

Resolver conflictos de identidades

Para revisar los conflictos de identidades que puede encontrar durante la migración, consulte [Resolver conflictos de migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_conflicts.htm).

Cambiar el programa de trabajo de migración diaria

1. Inicie sesión en Tableau Server como administrador.
2. En el panel de navegación izquierdo, seleccione Usuarios (o Todos los sitios > Usuarios para un Tableau Server de varios sitios) y luego haga clic en la página Migración de identidad.

1. Junto al encabezado Descripción general de la migración, haga clic en el botón Editar programa.
2. En el cuadro de diálogo Editar programa, cambie cuándo y con qué frecuencia se pueden ejecutar los trabajos.
    
    **Nota:** puede ignorar las opciones de Prioridad y Ejecución en este cuadro de diálogo.
    
    ![Cuadro de diálogo Editar programa con opciones para editar la frecuencia de las migraciones.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_schedule.png)
3. Cuando acabe, haga clic en Actualizar.

Iniciar un trabajo de migración

1. Inicie sesión en Tableau Server como administrador.
2. En el panel de navegación izquierdo, seleccione Usuarios (o Todos los sitios > Usuarios para un Tableau Server de varios sitios) y luego haga clic en la página Migración de identidad.

1. Desde cualquier pestaña, seleccione un usuario o varios usuarios.
2. En el menú Acciones, seleccione Reintentar migración o Confirmar, según lo que necesite hacer.
    
    ![Menú desplegable de acciones de migración de identidad con opciones para Reintentar la migración o Confirmar.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_actions.png)
3. Junto al encabezado Descripción general de la migración, haga clic en la flecha desplegable Editar programa.
4. Seleccione Ejecutar ahora.
    
    ![Menú desplegable para editar el programa de migración con la opción de ejecutar ahora resaltada.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_runnow.png)

Pausar la migración de identidades

1. Inicie sesión en Tableau Server como administrador.
2. En el panel de navegación izquierdo, seleccione Usuarios (o Todos los sitios > Usuarios para un Tableau Server de varios sitios) y luego haga clic en la página Migración de identidad.

1. Junto al encabezado Descripción general de la migración, haga clic en la flecha desplegable Editar programa.
2. Seleccione Deshabilitar.

Reiniciar la migración de identidades

1. Inicie sesión en Tableau Server como administrador.
2. En el panel de navegación izquierdo, seleccione Usuarios (o Todos los sitios > Usuarios para un Tableau Server de varios sitios) y luego haga clic en la página Migración de identidad.

1. Junto al encabezado Descripción general de la migración, haga clic en la flecha desplegable Editar programa.
2. Seleccione Habilitar.

## Cambiar la configuración de migración de identidades

Para reducir cualquier posible tensión que la migración de identidades pueda tener en Tableau Server, la migración está configurada para ejecutarse con la configuración predeterminada que se detalla a continuación.

### Configuración de migración

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Tipo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Comandos TSM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Predeterminado</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Procedimiento</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Programa de trabajos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N/D</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3:00&nbsp;h, todos los días hasta completarse</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Configurable desde la página Migración de identidades; consulte <a href="#schedule" class="xref">Cambiar el programa de trabajo de migración diaria</a> más arriba</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Solicitudes de identidad de usuario por segundo (tasa)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hasta 5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2"><p>Si es necesario, puede utilizar el comando <code>tsm authentication identity-migration</code> para cambiar la configuración de migración enumerada anteriormente siguiendo los pasos a continuación.</p><ol><li value="1">Abra un símbolo del sistema como administrador en el nodo inicial (nodo en el que esté instalado TSM).</li><li value="2"><p>Ejecute uno o ambos comandos descritos en <a href="https://help.tableau.com/current/server-linux/es-es/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a>.</p><p>Por ejemplo, para cambiar el tiempo de ejecución del trabajo individual y la tasa de sus valores predeterminados, puede ejecutar el siguiente comando:</p><p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code></p></li></ol></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tiempo de ejecución de trabajo individual</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120&nbsp;minutos</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>Habilitar la migración de identidades</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Al habilitar la migración de identidades, Tableau Server puede utilizar el servicio de identidad para almacenar y administrar información de identidad del usuario.</p><ol><li value="1"><p>Abra un símbolo del sistema como administrador en el primer nodo (donde está instalado TSM) en el clúster.</p></li><li value="2"><p>Ejecute el siguiente comando:</p><p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code></p></li></ol><p><b>Nota:</b> La migración de identidades y el servicio de identidad son requisitos previos para ciertas capacidades como los <a href="https://help.tableau.com/current/server-linux/es-es/identity_pools.htm" target="_blank">grupos de identidades</a>. Para obtener más información sobre el comando tsm, consulte <a href="https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#identity_migration" class="xref">features.IdentityMigrationBackgroundJob</a>.</p></td></tr></tbody></table>

### Deshabilitar la migración de identidades

Si actualizó a las versiones 2021.4.21, 2022.1.17, 2022.3.9 y 2023.1.5 de Tableau Server, puede que deba deshabilitar la migración de identidades. Al deshabilitar la migración de identidades, Tableau Server no puede utilizar el servicio de identidad para almacenar y administrar información de identidad del usuario.

1. Abra un símbolo del sistema como administrador en el primer nodo (donde está instalado TSM) en el clúster.
2. Ejecute el comando siguiente:
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**Nota:** La migración de identidades y el servicio de identidad son requisitos previos para ciertas capacidades como los [grupos de identidades](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm).

## Completar la migración de identidades y configurar el servicio de identidad

Después de que se resuelvan o aborden todos los conflictos de usuarios y se ejecuten los trabajos de migración, debe configurar Tableau Server para usar el servicio de identidad para completar el proceso de migración de identidades.

### Paso 1: Validar y completar la migración de identidades

1. Inicie sesión en Tableau Server como administrador.
2. En el panel de navegación izquierdo, seleccione Usuarios (o Todos los sitios > Usuarios para un Tableau Server de varios sitios) y luego haga clic en la página Migración de identidad para verificar que la migración haya comenzado.
    
    Puede supervisar y administrar su progreso mediante la página de migración de identidad dedicada disponible en la página de usuarios de Tableau Server. Para obtener más información, consulte [Administrar la migración de identidades](#).
3. Resuelva o reconozca todos los conflictos de identidad como se describe en [Resolver conflictos de migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_conflicts.htm) para que la pestaña Todos los errores muestre "0" como en la imagen a continuación.
    
    ![Resumen de migración de identidad que muestra cero errores.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_failures_acknowledge.png)
4. Aplique _una_ de las siguientes opciones:
    
    - Para ejecutar el trabajo de migración de identidad ahora, junto al encabezado Descripción general de la migración, haga clic en la flecha desplegable Editar programa y luego seleccione Ejecutar ahora.
        
        ![Menú desplegable para editar el programa de migración con opciones para deshabilitar o ejecutar ahora.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_overview_runnow.png)
    - Como alternativa, puede esperar a que se ejecute el trabajo de migración durante la próxima hora programada.
5. Una vez completada la migración, desde la página Migración de identidad, valide que la Descripción general de la migración muestre 100 % completa.
    
    ![Barra de progreso de migración de identidades que indica que se completó el 100 %.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_complete.png)

### Paso 2: Configurar Tableau Server para usar el servicio de identidad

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

### Paso 3: Habilitar agrupaciones de identidades

1. Ejecute los comandos siguientes:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Nota:** La ejecución de estos comandos provoca que Tableau Server se reinicie.