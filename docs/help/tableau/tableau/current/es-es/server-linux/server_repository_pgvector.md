---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 967ec831da5473bb09fd865b618424d54755d0827d8bb53b89efaae9970ea193
title: Acerca de Tableau Server y la extensión pgvector en PostgreSQL
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67efc7cba5a095ff479afeff915ade01924ca409ec4f1558e3981599e69c24a1
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Acerca de Tableau Server y la extensión pgvector en PostgreSQL

A partir de la versión 2026.3.0, Tableau Server instala servicios que requieren una extensión PostgreSQL de código abierto llamada extensión pgvector.Esta extensión debe instalarse en el nivel del sistema operativo del equipo que ejecuta PostgreSQL y, si está presente, el servicio de administración de Tableau la habilita en PostgreSQL durante la instalación o actualización.En este tema se describen los pasos (si los hay) que debe seguir al instalar o actualizar Tableau Server.

## Directrices generales para instalar o actualizar Tableau Server

En la mayoría de los escenarios de instalación o actualización, no se requieren pasos ni acciones adicionales.Las únicas ocasiones en las que tendrá que realizar acciones especiales son:

- Instalaciones nuevas o actualizaciones con repositorios externos que usan Azure o una instalación independiente de PostgreSQL para el repositorio externo:
    
    - Uso de Azure para el repositorio externo
        
        Si usa Azure, debe asegurarse de que la extensión pgvector esté disponible en el nivel del sistema operativo y accesible para la lista de admisión del servidor PostgreSQL antes de instalar Tableau Server.Para obtener más información, consulte la documentación en el [repositorio de GitHub de código abierto de pgvector](https://github.com/pgvector/pgvector) y la documentación de Azure para conocer más detalles.
        
        o
    - Uso de una instancia independiente de PostgreSQL para el repositorio externo
        
        Si usa un repositorio externo independiente, los pasos dependen del tipo y la versión de PostgreSQL que tenga.Consulte la documentación de su versión particular de PostgreSQL y la documentación en el [repositorio de GitHub de código abierto de pgvector](https://github.com/pgvector/pgvector).

Todos los demás escenarios de instalación y actualización no requieren pasos adicionales.Siga los pasos habituales para su empresa:

- [Instalar y configurar Tableau Server](https://help.tableau.com/current/server-linux/es-es/install_config_top.htm),
- [Instalar Tableau Server con el repositorio externo PostgreSQL](https://help.tableau.com/current/server-linux/es-es/server_external_repo_new_install.htm)
- [Descripción general de la actualización de Tableau Server](https://help.tableau.com/current/server-linux/es-es/upgrade.htm)
- [Actualizar Tableau Server con repositorio externo para utilizar una nueva versión principal de PostgreSQL](https://help.tableau.com/current/server-linux/es-es/server_external_repo_upgrade_postgres.htm)

## Compatibilidad de productos

En la tabla siguiente se muestra la versión de PostgreSQL compatible con Tableau Server.Utilice esta tabla para determinar la versión de PostgreSQL que se va a instalar para su repositorio externo.

**Nota:** La versión de compatibilidad máxima para cualquier versión de Tableau Server es la versión principal mínima o cualquier actualización secundaria.Por ejemplo, si la versión compatible mínima de PostgreSQL es 17.7, la versión compatible máxima es 17.x donde <x> es igual o superior a 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Versiones de Tableau Server</th><th>Versiones mínimas compatibles con PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

## ¿Quién puede hacer esto?

Los administradores de Tableau Server pueden actualizar y configurar Tableau Server.