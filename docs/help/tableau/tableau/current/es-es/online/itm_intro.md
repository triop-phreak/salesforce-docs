---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2eaf8dc3fdd152ec9ff4084a8089280b8c389f9e0ccdb9d2f09110600729f4c2
title: Acerca de Advanced Management
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/es-es/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 764b900fbbe3e2d09781381ad719add9a27534ed527f544888003079ff578d15
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Acerca de Tableau Advanced Management en Tableau Cloud

**Importante:** A partir del 16 de septiembre de 2024, Advanced Management ya no está disponible como opción complementaria independiente. Las capacidades de Advanced Management solo están disponibles si compró previamente Advanced Managemet o si compra ciertas ediciones con licencia: Tableau Enterprise, Tableau Cloud+, o Tableau+ Bundle (disponible para Tableau Cloud), o Tableau Enterprise o Tableau Server+ (disponible para Tableau Server).

Tableau Advanced Management es una colección de funcionalidades diseñadas para proporcionar capacidades mejoradas de seguridad, capacidad de administración y escalabilidad para su implementación de Tableau Cloud.

## Licencias de Advanced Management

Advanced Management se licencia por implementación en Tableau Cloud como parte del conjunto Tableau Enterprise, Tableau Cloud+ o Tableau+.

- Advanced Management solo puede utilizarse una implementación de Tableau Cloud. Para obtener más información sobre cómo adquirir Advanced Management para una implementación existente de Tableau Cloud, póngase en contacto con su administrador de cuentas.
- Si Advanced Management se elimina o desactiva en su implementación, ya no podrá usar las funcionalidades asociadas con Advanced Management.

## Tabla de funcionalidades

La siguiente tabla enumera las funciones que se incluyen con Advanced Management:

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Funcionalidad</th><th>Descripción</th><th>Requisitos para utilizar la función</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> proporciona una manera fácil de copiar o migrar contenido entre proyectos de Tableau en su implementación de <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>.<p>Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/cmt-intro.htm" class="xref">Acerca de Content Migration Tool de Tableau</a></p></td><td><ul><li><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> se debe instalar en una versión de Microsoft Windows que admita .NET 4.6.1 (Windows 7 o posterior, Windows Server 2008R2 o posterior).</li></ul></td></tr><tr><td>Registro de actividad</td><td>El registro de actividad registra los eventos a nivel de inquilino y de sitio para realizar auditorías y análisis adicionales. Según el evento que desee revisar, se accede a los datos de registro mediante la API de REST de Tableau Cloud Manager (TCM) o Amazon Simple Storage Service (S3). Los datos se actualizan en menos de 15 minutos y tienen hasta 365 días de retención.<p>Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/activity_log_overview.htm" class="xref">Registro de actividad</a>.</p></td><td><ul><li><p>API de REST de TCM: requiere un usuario de Tableau con un rol de administrador de la nube y un cliente capaz de realizar llamadas a la API. Para obtener más información, consulte <a href="https://help.tableau.com/current/api/cloud-manager/es-es/index.html" target="_blank">Descripción general de la API de REST de TCM</a>.</p></li><li><p>Amazon S3: requiere una cuenta de Amazon Web Services (AWS), un depósito de Amazon S3 para recibir datos y una clave de AWS Key Management Service. Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/activity_log_setup.htm" class="xref">Configurar registro de actividad</a>.</p></li></ul></td></tr><tr><td>Retención de datos de Información de administración</td><td>Las fuentes de datos de Información de administración retienen hasta 365 días de datos del sitio.<p>Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/adminview_insights.htm" class="xref">Utilizar Información de administración para crear vistas personalizadas</a>.</p></td><td>&nbsp;</td></tr><tr><td>Claves de cifrado administradas por el cliente</td><td>Las claves de cifrado administradas por el cliente le brindan un nivel adicional de seguridad al permitirle encriptar los extractos de datos de su sitio con una clave específica del sitio administrada por el cliente. Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/to_customer_managed_encryption_keys.htm" class="xref">Claves de cifrado administradas por el cliente</a>.</td><td>&nbsp;</td></tr><tr><td>Capacidad del sitio aumentada</td><td>Con <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> obtiene los siguientes aumentos de capacidad para sus sitios con licencia:<ul><li>Almacenamiento de hasta 5&nbsp;terabytes (TB)</li><li>Tamaño recomendado de archivo de 25&nbsp;gigabytes (GB)</li></ul><p>Para obtener más información sobre la capacidad del sitio, consulte <a href="https://help.tableau.com/current/online/es-es/to_site_capacity.htm" class="xref">Capacidad de Tableau Cloud</a>.</p></td><td>&nbsp;</td></tr></tbody></table>

## Otros artículos de esta sección