---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b2751d4790322d9e7169a78424470ef379056ff31ae5ea98dd106a4bc61f391
title: Opciones de implementación de Tableau Server en el Alibaba Cloud
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/ts_alibaba_deployment_options.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/ts_alibaba_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 193b0dd73995d57ecc751fdc9a92876b696c0cdf86f6f9c91d7811d473d2cf3e
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Opciones de implementación de Tableau Server en el Alibaba Cloud

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Puede implementar Tableau Server en una instancia de Alibaba Cloud Elastic Compute Service (ECS). Una implementación de Tableau Server en el Alibaba Cloud admite lo siguiente:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Implementación automática de Alibaba Cloud ECS</th></tr><tr><td>Listo para producción</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Actualizar Tableau sin reemplazar la instancia</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Instalación en Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Instalación en Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Escalado vertical</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Escalado horizontal (añadir nodos)</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Compatibilidad con Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr><tr><td>Licencia BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server/es-es/Img/greencheckmark.png" alt="Icono de marca de verificación que indica éxito."></td></tr></tbody></table>

La opción de implementación automática se describe a continuación en mayor detalle:

- **Implementación automática en una instancia de Alibaba Cloud Elastic Compute Service (ECS)**: proporciona la mayor flexibilidad y opciones para personalizar Tableau Server en función de su entorno.
    
    La implementación automática de Tableau Server en una instancia de ECS se recomienda para entornos de desarrollo, prueba y producción que comienzan de forma simple, pero que pueden necesitar ampliarse más adelante.
    
    Para obtener más información sobre la implementación automática, consulte [Implementar automáticamente un Tableau Server único en el Alibaba Cloud](https://help.tableau.com/v0.0/server/es-es/ts_alibaba_single_server.htm). Para obtener más información sobre la implementación en un entorno distribuido, consulte [Implementar automáticamente Tableau Server en el Alibaba Cloud en un entorno distribuido](https://help.tableau.com/v0.0/server/es-es/ts_alibaba_multiple_server.htm).

Para obtener más información sobre las opciones de licencias de Tableau Server, consulte [Información general sobre licencias](https://help.tableau.com/v0.0/server/es-es/license_server_overview.htm).