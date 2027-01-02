---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b110e0137e826bc07e2949c4426e22b4601c637740f93f1633e24bbe1c98666
title: Utilizar Tableau Cloud Manager
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/current/online/es-es/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6750d4e04058882d4148c9e47c1a6ad22966f5e2c93f88ddeaea6059e90836c
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[Saltar al contenido principal](#main-content)

# Utilizar Tableau Cloud Manager

Tableau Cloud Manager (TCM) proporciona a los administradores una interfaz de administración centralizada para supervisar los sitios de Tableau Cloud de su organización. Con TCM, los administradores de la nube pueden crear y editar sitios, administrar usuarios y supervisar el consumo de licencias en múltiples sitios, todo desde una única ubicación. Cualquier cambio realizado dentro de TCM se aplica en el nivel superior, o inquilino, y luego se comparte en todos los sitios asociados, lo que garantiza una administración y gobernanza optimizadas.

Para obtener información sobre las capacidades de la API de REST de Tableau Cloud Manager, consulte [API de REST de Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/es-es/index.html).

Los administradores de la nube son los únicos usuarios con acceso a Tableau Cloud Manager, un rol asignado explícitamente dentro de TCM. Si bien la mayoría de los administradores de la nube suelen acceder a un único inquilino de TCM, la estructura de su organización puede permitir el acceso a varios inquilinos.

Ahora que analizamos las capacidades de TCM, exploremos los conceptos que administra dentro de Tableau Cloud.

## Comprender la administración de inquilinos y sitios en Tableau Cloud

Antes de pasar a Tableau Cloud Manager (TCM), es importante conocer los conceptos de inquilino y sitio para comprender la estructura administrativa de Tableau Cloud.

**Inquilino:** un inquilino en Tableau Cloud es la capa administrativa de nivel superior que abarca la implementación de Tableau Cloud de su organización. Piense en un inquilino como el contenedor que alberga todos sus sitios, usuarios y licencias. Los administradores de la nube operan en este nivel a través de TCM, lo que garantiza un control centralizado sobre Tableau Cloud. Dentro de esta estructura, TCM actúa como una ubicación centralizada para configurar cambios para múltiples sitios, como agregar o eliminar usuarios y administración de licencias.

**Sitio:** en comparación, un sitio está bajo el inquilino y puede considerarse como un espacio de trabajo o un entorno dedicado para un equipo, departamento o proyecto específico. Cada sitio tiene su propio conjunto de contenido, usuarios y permisos, que administran los administradores del sitio. Si bien los administradores de sitios tienen control sobre sus sitios individuales, incluida la administración de libros de trabajo, fuentes de datos y acceso de usuarios, operan dentro de las restricciones establecidas a nivel de inquilino. Los sitios proporcionan un área enfocada para la colaboración y el análisis sin exponer las funciones administrativas del inquilino.

![](/tableau/current/es-es/online/es-es/Img/tcm_tenant_sites.png)

En resumen, el inquilino es la capa administrativa que contiene todos los sitios y un sitio es un entorno contenido donde los equipos pueden trabajar de forma independiente. Esta estructura permite un control centralizado a nivel de inquilino y una administración flexible a nivel de sitio, lo que permite a las organizaciones adaptar su uso de Tableau Cloud de manera eficiente y segura.

## Otros artículos de esta sección