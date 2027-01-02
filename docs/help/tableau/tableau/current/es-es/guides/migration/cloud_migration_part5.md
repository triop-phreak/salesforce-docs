---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9af2657344c704ceffa08b8fdbf2753279c7c663a9bc9493b6e66a53d83d642
title: Configurar permisos y acceso al contenido para usuarios migrados
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e251792b1ec04373fef93b9258f23063106a3603e6777cd39911d8b7a5bc4cf0
description: Está en la Guía de migración manual de Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Configurar permisos y acceso al contenido para usuarios migrados

Está en la [Guía de migración manual de Tableau Cloud.](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm) Esta guía describe cómo migrar manualmente las implementaciones de Tableau Server con menos de 100 usuarios a Tableau Cloud.

Ahora que ha agregado sus fuentes de datos, libros de trabajo y flujos de Prep a Tableau Cloud, está listo para agregar sus usuarios. Antes de hacerlo, es importante comprender cómo determina Tableau quién tiene acceso a qué datos. Tableau Cloud le permite designar quién tiene acceso al contenido y le permite restringir el acceso a los datos dentro de una fuente de datos.

Usaremos herramientas de acceso al contenido para restringir quién tiene acceso a un elemento de contenido y herramientas de seguridad de nivel de fila para restringir los datos que un usuario puede ver dentro de una fuente de datos.

## Acceso al contenido

Los proyectos, los proyectos anidados y los elementos de contenido individuales están sujetos a reglas de permisos. Puede ver cómo se usan esas reglas en su entorno de Tableau Server y luego volver a crearlas en Tableau Cloud. Consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm).

## Seguridad a nivel de fila

Si tiene fuentes de datos o libros de trabajo con seguridad de nivel de fila, sus permisos y cálculos de seguridad de nivel de fila deberán actualizarse para Tableau Cloud porque los nombres de usuario y de grupo pueden cambiar durante una conversión. Consulte [Restringir el acceso a nivel de fila de datos](https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters.htm) y [Crear una directiva de datos para la seguridad a nivel de fila](https://help.tableau.com/current/online/es-es/dm_vconn_create_rlspolicy.htm).

## Flujo de trabajo de migración

Esta guía está organizada según un proceso detallado para migrar a Tableau Cloud:

1. [Planificar su migración](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part1.htm)
2. [Crear y configurar un sitio de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2.htm)
3. [Migrar conexiones virtuales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2-5.htm)
4. [Migrar fuentes de datos, libros de trabajo y flujos de Prep a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part3.htm)
5. [Volver a crear programas de actualización para Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part4.htm)
6. **Usted está aquí**: configurar permisos y acceso al contenido para usuarios migrados
7. [Añadir usuarios restantes a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part6.htm)
8. [Lista de verificación de migración de usuarios finales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part7.htm)