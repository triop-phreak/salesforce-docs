---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d11bb06041c8d6b8074e3452a9ab0b4b0f3caae5d947c820d96442441a48132
title: Acerca de la migración de identidades
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/identity_migration.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/identity_migration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8e525c710260e1d665b96e3996c61c49c64e48ea71c1fe6482daaa354d54f3c
description: Run the identity migration to move Tableau Server to use the Identity Service.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Acerca de la migración de identidades

A partir de la versión 2022.1, Tableau Server almacena y administra la información de identidad mediante el servicio de identidad. La migración de identidad es un requisito previo para configurar y usar [grupos de identidad](https://help.tableau.com/current/server-linux/es-es/identity_pools.htm).

> [!WARNING]
> 
> **Importante:** Si no tiene pensado utilizar la capacidad de grupos de identidades, le recomendamos que no ejecute la migración de identidades. Ejecutar la migración de identidades si no tiene pensado usar los grupos de identidades no aportará ventajas a su implementación de Tableau Server.

Para implementaciones existentes, si actualiza Tableau Server a la versión 2022.1 (o posterior) y restaura una copia de seguridad de Tableau 2021.4 (o anterior), puede iniciar la migración de identidades después de que finalice la actualización de Tableau Server para completar el nuevo servicio de identidad. La migración de identidades completa las tablas del servicio de identidad adicionales para todos los usuarios de Tableau Server, que luego se usan para autenticar a los usuarios a través del servicio de identidad. La migración se ejecuta en segundo plano y no interrumpirá ni interferirá con el uso de Tableau Server por parte de sus usuarios.

Como administrador, puede supervisar y administrar la migración, incluso cambiar cuándo se ejecuta la migración o resolver cualquier posible conflicto de migración, a través de la página **Migración de identidades** dedicada disponible en la página usuarios de Tableau Server. Esta página estará disponible todo el tiempo que dure el proceso de migración.

## Resumen de los pasos para implementaciones existentes

Para implementaciones nuevas y existentes, debe configurar Tableau Server para usar el servicio de identidad después de que se complete la migración para aprovechar las mejoras en la estructura de identidad y configurar grupos de identidades.

> [Paso 1: Antes de comenzar](#step1)
> 
> [Paso 2: Habilitar el nuevo esquema y la capacidad de inicio de sesión](#step2)
> 
> [Paso 3: Iniciar la migración de identidades](#step3)
> 
> [Paso 4: Completar la migración de identidades](#step4)
> 
> [Paso 5: Configurar Tableau Server para usar el servicio de identidad](#step5)
> 
> [Paso 6: Habilitar agrupaciones de identidades](#step6)

### Términos clave

- **Servicio de identidad**: un servicio en Tableau Server 2022.1 (y versiones posteriores) que es responsable de la administración de las identidades de los usuarios, incluida la autenticación y el aprovisionamiento. El servicio utiliza un esquema de identidad en el que las identidades de los usuarios están representadas por las tablas del servicio de identidad y la tabla heredada "system\_users".
- **Grupos de identidades**: una herramienta de administración de identidades que utiliza información de aprovisionamiento y autenticación para permitir el acceso de los usuarios a Tableau Server. Los grupos de identidades permiten un flujo de trabajo de administración de identidades más centralizado y flexible basado en el servicio de identidad para el almacenamiento y la administración de identidades de usuario en Tableau Server.
- **Modo de almacenamiento de identidad heredado**: un esquema de identidad limitado utilizado por Tableau Server 2021.4 (y versiones anteriores), donde las identidades de los usuarios solo se representan mediante la tabla heredada "system\_users".
- **Migración de identidades**: el proceso de auditoría que evalúa las identidades de usuario existentes de Tableau Server, consulta los almacenes de identidades externos ascendentes para obtener información de identidad adicional (según corresponda) e importa esa información de identidad adicional al servicio de identidad.
- **Almacén de identidades externo**: un tipo de almacén de identidades externo y ascendente en Tableau Server donde toda la información de identidad se almacena y administra mediante un servicio de directorio externo \[Active Directory (AD) o LDAP\]. Si está configurado, Tableau Server se sincroniza con el directorio externo para que exista una copia de la información de identidades en Tableau Server.
- **Almacén de identidades local**: un tipo de almacén de identidades proporcionado por Tableau Server. Si está configurado, Tableau Server almacena y administra la información de identidades en el repositorio de Tableau Server sin ningún directorio externo configurado para esta información.
- **Usuario del sistema:** un usuario de Tableau Server. Un usuario corresponde a un registro de inicio de sesión ("system\_users"), tanto en el servicio de identidad (mediante la tabla "system\_users\_identities") como en el modo de almacenamiento de identidad heredado. Un registro "system\_users" puede tener varias identidades de usuario asociadas y habilitarse para iniciar sesión en varios sitios. El vínculo entre un registro "system\_user" y los sitios se define en la tabla "users".

### Propósito de la migración de identidades

Cuando crea una copia de seguridad de Tableau Server, la información de identidades se guarda en el esquema de identidades utilizado por la versión de Tableau Server para la que se creó la copia de seguridad. La migración es necesaria para completar la información del esquema de identidades utilizado en la copia de seguridad al esquema de identidades utilizado por el servicio de identidad.

**Esquema de identidades de Tableau Server 2021.4 y versiones anteriores**

![Un diagrama de un servicio de aplicación con dos cuadros denominados "system\_users" y "domains".](/tableau/current/es-es/server-linux/es-es/Img/id_mig_tables_legacy.png)

El esquema de identidades utilizado por el modo de almacenamiento de identidades heredado consta de dos tablas: "system\_users" y "domains".

**Esquema de identidades de Tableau Server 2022.1 y versiones posteriores**

![Un diagrama que ilustra las tablas de base de datos para el servicio de identidad.](/tableau/current/es-es/server-linux/es-es/Img/id_mig_tables.png)

El esquema de identidades utilizado por el servicio de identidad incluye las tablas heredadas "system\_users" y las tablas complementarias del servicio de identidad (\*\_identity\_stores e \*identities) que recopilan más información de identidad. Las tablas adicionales ayudan a reducir los problemas que pueden causar los cambios ascendentes en los almacenes de identidades externos.

### Qué sucede durante la migración de identidades

Cuando se migra la información sobre las identidades de los usuarios, la información de identidades almacenada en la tabla heredada "system\_users" se complementa con las tablas del servicio de identidad.

El tipo de tablas de servicio de identidad con las que se complementa la información de identidad depende del tipo de almacén de identidades para el que esté configurado Tableau Server: local, Active Directory (AD) o protocolo ligero de acceso a directorios (LDAP).

- Para los tipos de almacén de identidades de **AD**, las tablas del servicio de identidad solo heredan atributos inequívocos o atributos que no están almacenados en el mismo registro de la base de datos.
    
    Por ejemplo, sAMAccountNAme y userPrincipalName (UPN) se pueden almacenar en el mismo registro de nombre de una tabla "systems\_users" heredada, lo que puede ocurrir como resultado de una serie compleja de reglas. En la mayoría de los casos, la migración puede interpretar correctamente y migrar correctamente la identidad del usuario. Sin embargo, si la migración produce resultados ambiguos, debe reconocer manualmente la ambigüedad o resolver manualmente el conflicto mediante la página dedicada a la migración de identidades. Para obtener más información, consulte [Resolver conflictos de migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_conflicts.htm).
- Para los tipos de almacén de identidades de **LDAP**, como los tipos de almacén de identidades de AD, las tablas del servicio de identidad solo heredan atributos inequívocos. En la mayoría de los casos, la migración puede interpretar correctamente y migrar correctamente la identidad del usuario. Sin embargo, si la migración produce resultados ambiguos, debe reconocer manualmente la ambigüedad o resolver manualmente el conflicto mediante la página dedicada a la migración de identidades. Para obtener más información, consulte [Resolver conflictos de migración de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_conflicts.htm).
- Para los tipos de almacén de identidad **local**, las tablas del servicio de identidad heredan los campos de usuario y dominio directamente. Esto significa que no se necesita información adicional o resolución manual de su parte. Cuando Tableau Server está configurado para este tipo de almacén de identidades, la migración de las identidades de los usuarios ocurre después del proceso de restauración de la copia de seguridad de Tableau Server.

## Realizar la migración de identidades

### Paso 1: Antes de comenzar

Antes de comenzar, identifique su versión y método de actualización de Tableau Server a continuación (si corresponde) para determinar los próximos pasos en la migración de identidades.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Ascenso desde</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Ascenso a</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Método de actualización</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">Siguientes pasos</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/d</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versiones de Tableau Server: 2022.1.0 (y posteriores), 2022.3.0 (y posteriores), 2023.1 (y posteriores) y posteriores</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nueva instalación</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vaya al <a href="#step2">paso 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versiones de Tableau Server: 2022.1-2022.1.7, 2022.3-2022.3.9 o 2023.1-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versiones de Tableau Server: 2022.1.8 (y posteriores), 2022.3.10 (y posteriores), 2023.1.6 (y posteriores) y posteriores</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/d</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>¿Ha habilitado el nuevo esquema para iniciar sesión (es decir, <code>wgserver.authentication.legacy_identity_mode.enabled -v false</code>)?</p><ul><li><p>Si no, vaya a <a href="#step2">Paso 2</a>.</p></li><li><p>Si es así, vaya a <a href="#step6">Paso 6</a>.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versiones de Tableau Server: 2021.4.x o anteriores</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Versiones de Tableau Server: 2022.1.8 (y posteriores), 2022.3.10 (y posteriores), 2023.1.6 (y posteriores) y posteriores</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/d</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vaya al <a href="#step2">paso 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Versiones de Tableau Server: 2021.4.x o anteriores</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Versiones de Tableau Server: 2022.1.0-2022.1.7, 2022.3.0-2022.3.9 o 2023.1.0-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Si quiere realizar una <b>actualización Azul/Verde o </b><b>una actualización manual</b> para Tableau Server 1) al instalar Tableau Server en un nuevo equipo y luego 2) realizar una <b>copia de seguridad y restaurar Tableau Server con los comandos de <a href="https://help.tableau.com/current/server-linux/es-es/cli_maintenance_tsm.htm#tsm">mantenimiento de tsm (copia de seguridad y restauración)</a></b>, debe realizar algunos pasos adicionales para iniciar la migración.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vaya a <a href="https://help.tableau.com/current/server-linux/es-es/identity_migration_troubleshoot.htm" class="xref">Solucionar problemas con la migración de identidades</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Si utiliza una <b>actualización "in situ" de un solo servidor o de varios nodos</b> de Tableau Server con el método que se describe aquí, no es necesario que realice ningún paso adicional para iniciar la migración. La migración se inicia después de que se complete la actualización de Tableau Server a la versión 2022.1 (o posterior).</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vaya al <a href="#step2">paso 2</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Si quiere <b>actualizar</b> Tableau Server 1) al instalar Tableau Server en un nuevo equipo y luego 2) <b>exportar e importar información de configuración y topología con los comandos de <a href="https://help.tableau.com/current/server-linux/es-es/cli_settings_tsm.htm">configuración de tsm (exportar e importar)</a></b>, tampoco se requieren pasos adicionales para iniciar la migración. La migración se inicia después de que se complete el proceso de importación en el nuevo equipo de Tableau Server.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vaya al <a href="#step2">paso 2</a>.</td></tr></tbody></table>

### Paso 2: Habilitar el nuevo esquema y la capacidad de inicio de sesión

Antes de iniciar la migración de identidad, el nuevo esquema de identidad debe habilitarse mediante el comando tsm [features.NewIdentityMode](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#identity_mode_new); y continuar permitiendo el inicio de sesión en Tableau Server mientras se lleva a cabo el proceso de migración de identidad con los comandos [wgserver.authentication.legacy\_identity\_mode.enabled](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#legacy_identity_mode) o [tsm authentication legacy-identity-mode <commands>](https://help.tableau.com/current/server-linux/es-es/cli_authentication_tsm.htm#tsm_identity_mig_legacy).

1. Abra un símbolo del sistema como administrador en el primer nodo (donde está instalado TSM) en el clúster.
2. Ejecute el comando siguiente:
    
    ```
    tsm configuration set -k features.NewIdentityMode -v true
    ```
3. Ejecute los siguientes comandos según la versión de Tableau Server que esté ejecutando:
    
    - Para las versiones 2022.1.8 (y posteriores), 2022.3.10 (y posteriores), 2023.1.6 (y posteriores) y posteriores de Tableau Server:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v true
        tsm pending-changes apply
        ```
    - Para las versiones de Tableau Server 2022.1.0-2022.1.7, 2022.3-2022.3.9 o 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode enable
        tsm pending-changes apply
        ```
    
    **Nota:** La ejecución de estos comandos provoca que Tableau Server se reinicie.

### Paso 3: Iniciar la migración de identidades

**Nota:** Si actualizó a las versiones 2022.1-2022.1.7, 2022.3-2022.3.9 o 2023.1-2023.1.5 de Tableau Server, la migración de identidades comienza de forma predeterminada y puede pasar al [Paso 4: Completar la migración de identidades](#step4) a continuación.

Para iniciar la migración de identidades, debe habilitar la capacidad de migración de identidades mediante el comando tsm [features.IdentityMigrationBackgroundJob](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#identity_migration).

1. Ejecute el comando siguiente:
    
    ```
    tsm configuration set -k features.IdentityMigrationBackgroundJob -v true
    ```

Una vez que comience la migración de identidades, verá una notificación en Tableau Server que lo vincula a la página Migración de identidades. La página Migración de identidades es donde puede supervisar el estado de la migración de identidades y los conflictos de identidades que deben resolverse.

### Paso 4: Completar la migración de identidades

**Nota**: Omita este paso para instalaciones nuevas.

Para completar la migración de identidades, todos los conflictos de identidad deben resolverse o reconocerse antes de que pueda habilitar el servicio de identidad para Tableau Server.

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

### Paso 5: Configurar Tableau Server para usar el servicio de identidad

Una vez completada la migración de identidades, configure Tableau Server para usar el servicio de identidad.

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

### Paso 6: Habilitar agrupaciones de identidades

Cuando haya completado la migración de identidad y habilitado el Servicio de identidad, habilite la capacidad de agrupaciones de identidades como preparación para la configuración de [agrupaciones de identidades](https://help.tableau.com/current/server-linux/es-es/identity_migration_manage.htm).

1. Ejecute los comandos siguientes:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Nota:** La ejecución de estos comandos provoca que Tableau Server se reinicie.

## Otros artículos de esta sección