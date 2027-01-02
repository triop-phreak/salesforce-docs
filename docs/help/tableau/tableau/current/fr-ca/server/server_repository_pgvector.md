---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d488a8e54d5af09b8ef6ea307d56500660508fb61ff131049d1142e3c101df4
title: À propos de Tableau Server et de l’extension pgvector dans PostgreSQL
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e545e046ff300513c69e90ceca20b62a9188bcd0e9f6b3131b6ce6ae8d20a20a
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# À propos de Tableau Server et de l’extension pgvector dans PostgreSQL

Depuis la version 2026.3.0, Tableau Server installe des services qui requièrent une extension PostgreSQL en source libre nommée pgvector.Cette extension doit d’abord être installée sur le système d’exploitation de l’ordinateur qui exécute PostgreSQL. Si elle est présente, le service d’administration de Tableau l’active ensuite dans PostgreSQL pendant l’installation ou la mise à niveau.Cette rubrique décrit les étapes à suivre, le cas échéant, lors de l’installation ou de la mise à niveau de Tableau Server.

## Consignes générales pour l’installation ou la mise à niveau de Tableau Server

Dans la plupart des scénarios d’installation ou de mise à niveau, aucune étape ni action supplémentaire n’est requise.Les mesures particulières ne sont requises que dans les cas suivants :

- Nouvelles installations ou mises à niveau avec des référentiels externes qui utilisent Azure ou une installation autonome de PostgreSQL pour le référentiel externe :
    
    - Utilisation d’Azure pour le référentiel externe
        
        Si vous utilisez Azure, assurez-vous que l’extension pgvector est disponible dans le système d’exploitation et qu’elle figure dans la liste d’autorisations du serveur PostgreSQL avant d’installer Tableau Server.Pour plus d’informations, consultez la documentation du [référentiel GitHub en source libre pgvector](https://github.com/pgvector/pgvector), ainsi que la documentation Azure.
        
        ou
    - Utiliser une instance autonome de PostreSQL pour le référentiel externe
        
        Si vous utilisez un référentiel externe autonome, les étapes dépendent de votre type et de votre version de PostgreSQL.Consultez la documentation correspondant à votre version de PostgreSQL, ainsi que celle du [référentiel GitHub en source libre pgvector](https://github.com/pgvector/pgvector).

Dans tous les autres scénarios d’installation et de mise à niveau, aucune étape supplémentaire n’est requise.Procédez comme d’habitude selon les pratiques de votre entreprise :

- [Installer et configurer Tableau Server](https://help.tableau.com/current/server/fr-ca/install_config_top.htm),
- [Installer Tableau Server avec le référentiel externe PostgreSQL](https://help.tableau.com/current/server/fr-ca/server_external_repo_new_install.htm)
- [Présentation de la mise à niveau de Tableau Server](https://help.tableau.com/current/server/fr-ca/upgrade.htm)
- [Mettre à niveau Tableau Server avec un référentiel externe pour une nouvelle version majeure de PostgreSQL](https://help.tableau.com/current/server/fr-ca/server_external_repo_upgrade_postgres.htm)

## Compatibilité du produit

Le tableau ci-dessous répertorie la version de PostgreSQL qui est prise en charge avec Tableau Server.Utilisez ce tableau pour déterminer la version de PostgreSQL à installer pour votre référentiel externe.

**Remarque:** la version compatible maximale pour toute version de Tableau Server est la version majeure minimale ou toute mise à jour mineure de celle-ci. Par exemple, si la version compatible minimale de PostgreSQL est 17.7, la version compatible maximale est 17.x où <x> est égal ou supérieur à 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Version de Tableau Server</th><th>Versions compatibles minimales de PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16 <p>2025.1.7 - 2025.1.9</p></td><td>15,13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

## Qui peut le faire?

Les administrateurs Tableau Server peuvent mettre à niveau et configurer Tableau Server.