---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57b72bca0f5318e5f4b4b456b324ea5504d79970af10e9f0be8140a3215ca5ed
title: Exportar o importar un sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/sites_exportimport.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/sites_exportimport.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ca4acbe2307566d27136e6d35826ad0bac6a6da24a59909aa15cea092078118
description: Export or import a site to migrate information between Tableau Server sites.
---
[Saltar al contenido principal](#main-content)

# Exportar o importar un sitio

**Nota:** Para obtener información detallada sobre la migración de sitios de Tableau Server a Tableau Cloud, consulte nuestra [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm).

Se puede aprovisionar un nuevo sitio de Tableau Server importando (migrando) información desde otro sitio. Para ello, hay que exportar la información del sitio existente (sitio _fuente_) a un archivo. Luego, hay que realizar los pasos necesarios para verificar e importar esa información al sitio _de destino_.

## Opciones de migración del sitio

Puede migrar un sitio de las siguientes formas:

- A otro sitio en la misma instancia de Tableau Server.
- A un sitio en una instancia separada de Tableau Server.
- Desde Tableau Server en Windows a Tableau Server en Linux o viceversa.

**Nota:** Al migrar sitios entre instancias de Tableau Server, el sitio de destino debe estar en una versión de Tableau Server que sea igual o posterior a la versión de Tableau Server del sitio de origen. Tanto el sitio de origen como el de destino deben contar con versiones compatibles de Tableau Server.

## Limitaciones de migración del sitio

### Qué información se conserva en una exportación de sitio

- El archivo de exportación que cree conserva los libros de trabajo, los proyectos, las fuentes de datos y los usuarios. Esto engloba los permisos definidos en relación con el contenido, las listas de favoritos de los usuarios y las cuotas del sitio.
- Las vistas personalizadas de los usuarios se conservan. Sin embargo, según el tipo de migración de sitios, las URL de las vistas personalizadas podrían cambiar y los marcadores de los usuarios a las vistas podrían quedar inservibles.
- Cuando exporta un sitio en Tableau Server para importarlo a otro sitio de Tableau Server, se conservan los programas de suscripciones y actualizaciones de extracciones.

### Qué información no se conserva en una exportación de sitio

- Los datos de uso, que aparecen recogidos en las vistas administrativas del sitio, _no_ se conservan. Por ejemplo, los recuentos de vistas y fuentes de datos, las acciones de usuario y los datos de rendimiento.
- Los trabajos del procesador en segundo plano que estén en curso mientras se exporta un sitio no se exportarán y no aparecerán en el nuevo sitio una vez que se haya completado la importación.
- Los tokens de acceso OAuth incrustados en las conexiones de datos se restablecen. En el caso de esas fuentes de datos, será necesario modificar las conexiones y volver a autenticarse en los datos subyacentes.
- Los programas de flujos de preparación y tareas no están incluidos. Estos deberán migrarse manualmente.
- El contenido guardado en el espacio personal de los usuarios no está incluido.
- Las recopilaciones no se incluyen en las exportaciones de sitios hasta Tableau Server 2025.3.
- Al migrar sitios entre diferentes tipos de almacén de identidades (local a Active Directory/LDAP o Active Directory/LDAP a local), los filtros de usuario que utilizan Grupos se romperán debido a diferencias en la declaración de dominio. Después de la migración, debe volver a crear manualmente estos filtros de usuarios en todos los libros de trabajo y fuentes de datos afectados en el sitio de destino (específicamente en los que utilizan la función `ISMEMBEROF()`).

## Preparar los sitios de origen y de destino

Antes de exportar un sitio, complete la siguiente lista de comprobación para preparar los dos entornos. Algunas de las siguientes instrucciones dependen de si ambos sitios se encuentran en la misma instancia de servidor o en instancias distintas.

### Eliminar contenido obsoleto

Asegúrese de que el sitio fuente contiene únicamente aquello que desea importar al nuevo sitio. Como práctica recomendada, elimine de su sitio de origen todo lo que no desee incluir en su nuevo sitio, tanto si se incluyen en una exportación/importación como si deben migrarse manualmente. Elimine los libros de trabajo, fuentes de datos o proyectos en desuso. Si tiene flujos de preparación o programas de flujo que ya no utiliza, elimínelos también.

### Quitar los usuarios obsoletos

Confirme que todos los usuarios de servidor tienen licencia y quite aquellas cuentas que ya no estén en uso. Durante el proceso de importación no se pueden quitar usuarios, de modo que si los dos sitios están en la misma instancia de servidor, todos los usuarios que se exporten desde el sitio de origen se importarán al sitio de destino.

### Crear o identificar el sitio de destino

Un archivo de sitio se debe importar a un sitio que ya esté en la instancia de Tableau Server de destino. Dado que durante el proceso de importación se quita todo aquello del sitio de destino que no esté incluido en el archivo de importación, se recomienda realizar la importación a un sitio que esté vacío. Para obtener más información, consulte [Agregar o editar sitios](https://help.tableau.com/current/server-linux/es-es/sites_add.htm).

### Localizar los identificadores del sitio

El comando que use para exportar o importar un sitio necesita un parámetro que admita el ID de sitio. El identificador de sitio se puede obtener de la URL al iniciar sesión en el sitio desde un navegador web.

Si solamente hay un sitio en el servidor, tendrá el nombre Predeterminado. Cuando se inicia sesión en el sitio Predeterminado, la URL del navegador será parecida a esta:

`https://server-name/#/projects`

En la URL, la ausencia del parámetro `/site` indica que es el sitio predeterminado. El identificador del sitio predeterminado es "Predeterminado " sin las comillas.

En una implementación de Tableau Server con varios sitios, la URL del navegador incluye `#/site/`, seguido del identificador de sitio. La siguiente URL aparecería si va a la página Vistas de un sitio cuyo identificador es `finance`:

`https://localhost/#/site/finance/views`

![Una ventana del navegador web que muestra una dirección de Tableau Server.](/tableau/current/es-es/server-linux/es-es/Img/ms_URL.png)

### Comprobar el almacén de identidades

Se pueden realizar exportaciones e importaciones de sitios que no usen el mismo tipo de almacén de identidades de usuarios; sin embargo, necesitará modificar los archivos de mapeo usados para la importación. Este paso forma parte del proceso de importación y se describe en [Paso 3: confirmar que la configuración del sitio está correctamente asignada](#verify-site-mappings).

### Crear usuarios en el servidor de destino si lo precisa

El proceso de importación del sitio asigna usuarios al sitio de destino. Si el sitio de origen está en una instancia de Tableau Server distinta a la del sitio de destino, deberá crear usuarios en el servidor de destino para poder efectuar la importación. Si los dos sitios están en la misma instancia de Tableau Server, el sitio de destino tendrá acceso a los usuarios existentes y, por tanto, podrá omitir este paso.

### Configurar el servidor de destino para entregar suscripciones

Las suscripciones se importan, pero para poder entregarlas hay que configurar el servidor. Para obtener más información, consulte [Configurar un sitio para suscripciones](https://help.tableau.com/current/server-linux/es-es/subscribe.htm).

### Consultar los programas

En la página Programas aparecen los programas existentes relativos a las actualizaciones de extractos y las suscripciones.

![Programa de actualización de suscripciones y extracciones.](/tableau/current/es-es/server-linux/es-es/Img/sites_schedule.png)

En el caso de migraciones **de un sitio de Tableau Server a otro**, las actualizaciones y suscripciones asignadas a los programas predeterminados en el sitio de origen se asignan a los mismos programas en el sitio de destino. Si el sitio de origen tiene programas que no existen en el sitio de destino y el sitio de destino está además en otra instancia de Tableau Server, deberá crear los programas en el sitio de destino a los que quiera asignar los programas de origen. Los archivos de mapeo se pueden modificar para procurar que esto se lleve a cabo según lo previsto.

## Consejos para importar a un sitio objetivo con menos usuarios o programas

Cuando un sitio de destino tiene menos usuarios o programas que el sitio de origen, no se puede hacer la importación de varios a uno. La forma de abordar este asunto dependerá de si los sitios de origen y de destino están en la misma instancia de Tableau Server.

Se puede recurrir a cualquiera de los siguientes métodos según cuál sea su tipo de migración de sitio:

- Quite los usuarios o programas que sobren del sitio objetivo antes de realizar la exportación. Es la opción más recomendable si los dos sitios están en la misma instancia de servidor.
- Añada los usuarios o programas que falten al sitio de destino antes de empezar la importación. Esto es necesario si el sitio de destino está en otra instancia de servidor.
- Agregue los usuarios o programas que faltan al sitio objetivo en mitad del proceso de importación y actualice manualmente los archivos de mapeo. Esta opción solo se puede contemplar si los sitios están en la misma instancia.
- Asigne manualmente los usuarios o programas a usuarios y programas distintos en el sitio objetivo durante el proceso de importación. Esto es necesario si un nombre de usuario difiere entre servidores; por ejemplo, el usuario exportado denominado _adavis@company.com_ está definido en el sitio de destino como _davisa_.

## Migración de un sitio

Debe utilizar los comandos `tsm sites` para completar el proceso de migración del sitio. Los pasos siguientes le guiarán a través de la exportación de información desde el sitio de origen, la asignación de la configuración del sitio y la importación de los archivos asignados al sitio de destino.

### Paso 1: exportar un sitio

En el equipo de Tableau Server de origen, escriba el siguiente comando:

`tsm sites export --site-id <source-siteID> --file <filename>`  

Tableau Server debe estar en ejecución cuando use el comando `export`. Durante el proceso de exportación, Tableau Server bloquea el sitio que va a exportar.

Por ejemplo, para exportar un sitio con el identificador de sitio **weather-data** al archivo **export-file.zip**, escriba lo siguiente:

`tsm sites export --site-id weather-data --file export-file`

Tableau Server guarda `<export-file>.zip` de forma predeterminada en `/var/opt/tableau/tableau_server/data/tabsvc/files/siteexports`. Para obtener más información, consulte [tsm File Paths](https://help.tableau.com/current/server-linux/es-es/cli_default_filepaths_tsm.htm#import-file-location).

### Paso 2: generar los archivos de mapeo de la importación

Para generar los archivos de importación para el sitio de destino, necesitará el archivo .zip que creó al realizar los pasos descritos en [Paso 1: exportar un sitio](#export-site-steps).

**Nota:** El archivo exportado no otorga permiso de lectura a "Otros" de forma predeterminada. Según quién esté importando el archivo, es posible que deba ajustar los permisos en el archivo para permitir que alguien que no sea el propietario lo lea.

1. En el equipo de destino de Tableau Server, copie el archivo .zip exportado al directorio en el que Tableau Server espera encontrar los archivos que va a importar. Por ejemplo:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports`
2. Compruebe que el sitio de destino ya existe en Tableau Server, ya que el proceso de importación no creará un nuevo sitio. Para obtener más información, consulte [Preparar los sitios de origen y de destino](#before-you-export).
3. Ejecute el siguiente comando en el equipo de Tableau Server de destino (Tableau Server debe estar en ejecución):
    
    `tsm sites import --site-id <target-siteID> --file <export-file.zip>`
    
    Con este comando se genera un conjunto de archivos .csv que muestran el modo en que la configuración del sitio se va a asignar al sitio de destino. En los pasos descritos en la siguiente sección de este artículo, confirmará estos mapeos y las ajustará de acuerdo a sus necesidades.
    
    Estos archivos .csv se generan de forma predeterminada en un directorio `mappings` creado dentro de `siteimports`. Por ejemplo:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_<id>_<date-time>/mappings`
    
    Para obtener más información, consulte [tsm File Paths](https://help.tableau.com/current/server-linux/es-es/cli_default_filepaths_tsm.htm#import-file-location).

### Paso 3: confirmar que la configuración del sitio está correctamente asignada

Los archivos .csv generados en la sección anterior describen el modo en que los recursos del sitio de origen se van a asignar al sitio de destino cuando la importación finalice. Los elementos en los archivos que Tableau Server no haya podido asignar y que necesite editar se señalan mediante varios signos de interrogación de cierre (`???`). Para poder completar el proceso de importación, deberá reemplazar esos signos de interrogación por asignaciones válidas en el sitio de destino.

**Importante:** existen algunos requisitos a la hora de mapear usuarios, programas y recursos de contenido publicados, en especial cuando los sitios de origen y de destino están en instancias de Tableau Server diferentes. Para obtener más información, consulte [Preparar los sitios de origen y de destino](#before-you-export) anteriormente en este mismo artículo.

#### Para comprobar los archivos de mapeo

1. Vaya al directorio que contenga los archivos de asignación .csv generados a raíz del comando `tsm sites import`. El directorio predeterminado es:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_<id>_<date-time>/mappings`
2. Use el editor de texto de su elección para abrir uno de los archivos .csv en el directorio `mappings` y haga lo siguiente.
    
    1. Compruebe que los mapeos son correctos.
    2. Si una entrada aparece con varios signos de interrogación de cierre (`???`), reemplácelos por un valor válido.
        
        Para ver descripciones de las configuraciones en cada uno de estos archivos, use las tablas de la sección [Referencia de contenido de archivo de mapeo](#map-file-reference) más adelante en este mismo artículo.
    3. Guarde los cambios y conserve el formato de archivo CSV.
    
    Repita este proceso con el resto de archivos .csv.

### Paso 4: importar los archivos correctamente asignados al sitio de destino

Tras confirmar los mapeos de sitio en los archivos .csv, puede importar la configuración al nuevo sitio para finalizar el proceso de migración.

1. Ejecute el siguiente comando en el equipo de Tableau Server de destino:
    
    `tsm sites import-verified --import-job-dir <import-id-directory> --site-id <target-siteID>`
    
    Por ejemplo:
    
    `tsm sites import-verified --import-job-dir /var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_ff00_20180102022014457   --site-id new-site`
2. Cuando aparezca el mensaje que indica que la operación ha sido correcta, inicie sesión en el nuevo sitio y confirme que todo se importó según sus planes.

**Nota:** Los comandos `tsm sites import` y `tsm sites export` pueden dejar un sitio en el estado bloqueado si se produce un error. Para desbloquear un sitio, use el comando `tsm sites unlock`.

## Referencia de contenido de archivo de mapeo

En las tablas siguientes, se muestran las columnas en cada uno de los archivos de mapeo creados al ejecutar el comando `tsm site import`.

### Nombre de archivo CSV: mappingsDomainMapperForGroups

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Título de la columna</p></th><th><p>¿Admite edición?</p></th><th><p>Descripción</p></th></tr><tr><td><p>source_name</p></td><td><p>No</p></td><td><p>Nombre de grupo de usuarios del sitio fuente.</p></td></tr><tr><td><p>source_domain_name</p></td><td><p>No</p></td><td><p>El tipo de almacén de identidades en el sitio fuente: <b>local</b> (para la autenticación local) o un nombre de dominio (para Active Directory o el almacén de identidades externo LDAP).</p></td></tr><tr><td><p>target_domain_name</p></td><td><p>Sí*</p></td><td><p>El tipo de almacén de identidades en el sitio de destino: <b>local</b> para el almacén de identidades o un nombre de dominio (como ejemplo.com o ejemplo.lan) para Active Directory o el almacén de identidades externo LDAP.</p><p>*En relación con el grupo <span class="uicontrol">Todos los usuarios</span>, mantenga el valor <b>target_domain_name</b> establecido en <b>local</b>, aun cuando el servidor de destino esté configurado para el almacén de identidades de Active Directory. El grupo <b>Todos los usuarios</b> es un grupo de usuarios especial predeterminado que debe existir en todos los sistemas Tableau Server.</p></td></tr></tbody></table>

### Nombre de archivo CSV: mappingsScheduleMapper

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Título de la columna</p></th><th><p>¿Admite edición?</p></th><th><p>Descripción</p></th></tr><tr><td><p>source_name</p></td><td><p>No</p></td><td><p>Nombres de los programas de suscripción o extractos predeterminados del sitio fuente.</p></td></tr><tr><td><p>source_scheduled_action_type</p></td><td><p>No</p></td><td><p>El tipo de programa, ya sea <b>Actualizar extracto</b>, para actualizaciones de extracto, o <b>Suscripciones</b>, para entregas de suscripciones en el sitio fuente.</p></td></tr><tr><td><p>target_name</p></td><td><p>Sí</p></td><td><p>Nombres de los programas personalizados del sitio objetivo. Este valor se puede editar. Por ejemplo, si el nombre del programa es <b>Actualización de los viernes</b> en el sitio fuente, es posible cambiar el nombre a <b>Actualización de todos los viernes</b> en el sitio objetivo.</p></td></tr><tr><td><p>target_scheduled_action_type</p></td><td><p>No*</p></td><td><p>El tipo de programa, ya sea <b>Actualizar extracto</b>, para actualizaciones de extracto, o <b>Suscripciones</b>, para entregas de suscripciones en el sitio objetivo.</p><p>*En el improbable caso de que vea signos de interrogación de cierre (<code>???</code>) en esta columna, reemplácelos por un <b>extracto de actualización</b> o por <b>suscripciones</b> para que coincida con la entrada que se ve en <b>source_scheduled_action_type</b>.</p></td></tr></tbody></table>

### Nombre de archivo CSV: mappingsSiteMapper

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Título de la columna</p></th><th><p>¿Admite edición?</p></th><th><p>Descripción</p></th></tr><tr><td><p>source_url_namespace</p></td><td><p>No</p></td><td><p>Identificador del sitio fuente.</p></td></tr><tr><td><p>target_url_namespace</p></td><td><p>No</p></td><td><p>Identificador del sitio objetivo.</p></td></tr></tbody></table>

### Nombre de archivo CSV: mappingsSystemUserNameMapper

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 35%;"><col style="width: 15%;"><col style="width: 50%;"></colgroup><tbody><tr><th><p>Título de la columna</p></th><th><p>¿Admite edición?</p></th><th><p>Descripción</p></th></tr><tr><td><p>source_name</p></td><td><p>No</p></td><td><p>Atributo del nombre de usuario de un usuario en el sitio fuente.</p></td></tr><tr><td><p>source_domain_name</p></td><td><p>No</p></td><td><p>El tipo de almacén de identidades en el sitio fuente: <b>local</b> (para un almacén local) o un nombre de dominio (para Active Directory o LDAP) o <span class="uicontrol">externo</span>.</p></td></tr><tr><td><p>target_name</p></td><td><p>Sí</p></td><td><p>Atributo del nombre de usuario de los usuarios que se asignarán al sitio de destino durante la importación.</p><p>Confirme que todos los nombres de usuario de la lista existen en el servidor de destino y reemplace los signos de interrogación de cierre (<code>???</code>) por nombres de usuario que existan en el servidor de destino.</p><p>No se pueden crear nombres de usuario añadiendo filas al archivo CSV, como tampoco se pueden quitar nombres de usuario eliminando filas.</p><p>Puede editar un nombre de usuario de la columna <b>target_name</b> para que no coincida con sus homólogos originales siempre que existan en el servidor de destino con dicho nombre.</p><p>Por ejemplo, un usuario puede tener un valor en <b>source_name</b> de <b>agarcia@company.com</b> y un valor en <b>target_name</b> de <b>ashleygarcia@company.com</b>.</p><p>Un usuario del sitio de origen solo se puede asignar a un nombre de usuario en el sitio de destino.</p></td></tr><tr><td><p>target_domain_name</p></td><td><p>Sí</p></td><td><p>El tipo de almacén de identidades en el sitio de destino: <b>local</b> (para la autenticación local) o un nombre de dominio (para Active Directory o el almacén de identidades externo LDAP).</p></td></tr></tbody></table>

### Nombre de archivo CSV: MappingsScheduleRecurrenceMapperWithAutoCreation

Este archivo no requiere actualizaciones.