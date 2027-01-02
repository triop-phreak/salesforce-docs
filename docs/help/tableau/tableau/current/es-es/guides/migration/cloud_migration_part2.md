---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68f2a1d2560b16b92a2fe63d6981f50e3d45c799b849ab3157a8fc421c7f9ef1
title: Crear y configurar un sitio de Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d747bff88a9e0a24cb81a8050afea4922d50a78213bc7c153338faabacd9d05
description: Está en la Guía de migración manual de Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Crear y configurar un sitio de Tableau Cloud

Está en la [Guía de migración manual de Tableau Cloud.](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm) Esta guía describe cómo migrar manualmente las implementaciones de Tableau Server con menos de 100 usuarios a Tableau Cloud.

El proceso de migración que se describe en esta guía comienza trabajando con su administrador de cuentas para realizar la transición de sus licencias de Tableau del servidor a la nube. Si desea probar Tableau Cloud antes de su migración, también puede [probar Tableau Cloud](https://www.tableau.com/es-es/products/trial) en cualquier momento.

## Paso 1: Trabaje con un administrador de cuentas de Tableau para realizar la transición de licencias

El primer paso en su migración es trabajar con su administrador de cuentas para hacer la transición de su licencia de Server a Cloud. Una vez hecho esto, tiene 60 días de acceso a ambos productos. La mayoría de los clientes con 100 usuarios o menos completan este proceso de migración en una semana, por lo que debe haber suficiente tiempo para acceder a ambos productos durante la transición. Puede trabajar con su administrador de cuentas si necesita más tiempo.

## Paso 2: crear sitios adicionales de Tableau Cloud

Si ha creado varios sitios en Tableau Server, es posible que desee crear sitios equivalentes en Tableau Cloud utilizando [Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_intro.htm). Como administrador de la nube, puede [añadir sitios](https://help.tableau.com/current/online/es-es/cloud_manager_sites.htm) para separar entornos de contenido, administrar usuarios y licencias, y controlar permisos. La cantidad de sitios de Tableau Cloud que puede crear depende de la edición de Tableau que haya adquirido.

Después de crear sitios adicionales, continúe con los pasos restantes de este tema para cada sitio.

## Paso 3: especifique un método de autenticación

El método de autenticación predeterminado será Nombre de usuario y Contraseña (TableauID). Se requiere autenticación multifactor para los usuarios de TableauID, lo que garantiza un acceso seguro a Tableau Cloud. También admitimos muchas opciones de inicio de sesión único estándar del sector. Para obtener más información, consulte [Autenticación](https://help.tableau.com/current/online/es-es/security_auth.htm) para determinar qué método de autenticación tiene más sentido para su organización.

## Paso 4: familiarícese con el sitio

Recorra las [configuraciones del sitio](https://help.tableau.com/current/online/es-es/sites_add.htm) y asegúrese de que estén configuradas adecuadamente para las necesidades de su organización.

## Paso 5: configure la conectividad de datos

La forma en que Tableau Cloud se conecta a los datos difiere según el lugar donde se almacenan los datos. Cada método puede requerir una preparación diferente y se describe a continuación. Si no está seguro de qué opción es la adecuada para usted, póngase en contacto con su administrador de cuenta.

### Datos en la nube disponibles públicamente

Los datos en la nube disponibles públicamente incluyen Google Drive, Dropbox, OneDrive y Snowflake, por ejemplo.

Si la conexión es una base de datos, es posible que deba habilitar Tableau Cloud para consultarla. Para habilitar la conectividad, consulte [Autorizar el acceso a datos en la nube publicados en Tableau Cloud](https://help.tableau.com/current/pro/desktop/es-es/publish_tableau_online_ip_authorization.htm).

Para archivos planos como Excel y archivos .csv: recomendamos guardar estos archivos en una almacén en la nube como Google Drive, Dropbox o OneDrive. Luego puede habilitar la conectividad directa a los datos de Tableau Cloud. Si esa no es una opción, deberá configurar Tableau Bridge para mantener la conectividad con los archivos sin formato guardados localmente.

### Datos en las instalaciones físicas, archivos locales o en una nube privada

Los datos en archivos locales, en una nube privada y locales pueden ser archivos de SQL Server, Oracle o Excel locales, por ejemplo.

Si tiene requisitos de datos privados, deberá instalar y configurar [Tableau Bridge](https://help.tableau.com/current/online/es-es/to_bridge_install.htm). Tableau Bridge proporciona una comunicación segura entre Tableau Cloud y los datos detrás de firewalls. Instale Bridge detrás de su firewall en un equipo independiente que tenga acceso a sus datos. Consulte [Acerca del cliente de Bridge.](https://help.tableau.com/current/online/es-es/to_bridge_client.htm)

Opcional: Para archivos locales (Excel, CSV, etc.), puede guardarlos en un almacén en la nube como Google Drive, Dropbox, Onebox en lugar de usar Tableau Bridge.

## Flujo de trabajo de migración

Esta guía está organizada según un proceso detallado para migrar a Tableau Cloud:

1. [Planificar su migración](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part1.htm)
2. **Usted está aquí:** crear y configurar el sitio de Tableau Cloud 00
3. [Migrar conexiones virtuales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2-5.htm)
4. [Migrar fuentes de datos, libros de trabajo y flujos de Prep a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part3.htm)
5. [Volver a crear programas de actualización para Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part4.htm)
6. [Configurar permisos y acceso al contenido para usuarios migrados](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part5.htm)
7. [Añadir usuarios restantes a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part6.htm)
8. [Lista de verificación de migración de usuarios finales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part7.htm)