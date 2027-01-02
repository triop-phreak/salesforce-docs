---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a47eb0e452b1850081595634e2045c230621d2d10ef664d5b83092b6d72c82d
title: À propos de Tableau Server et de l’extension pgvector dans PostgreSQL
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5eca272842eededcee4a9c0866231f643312dd40597c81a3d2faff41a526e36
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# À propos de Tableau Server et de l’extension pgvector dans PostgreSQL

À compter de la version 2026.3.0, Tableau Server installe des services qui nécessitent une extension PostgreSQL open source appelée extension pgvector.Cette extension doit être installée au niveau du système d’exploitation de l’ordinateur exécutant PostgreSQL et, si elle est présente, elle est activée dans PostgreSQL par le service d’administration Tableau lors de l’installation ou de la mise à niveau.Cette rubrique décrit les étapes à suivre, le cas échéant, lors de l’installation ou de la mise à niveau de Tableau Server.

## Recommandations générales pour installer ou mettre à niveau Tableau Server

Dans la plupart des scénarios d’installation ou de mise à niveau, aucune étape ou action supplémentaire n’est requise.Les seuls cas où vous devrez prendre des mesures particulières sont :

- Nouvelles installations ou mises à niveau avec des référentiels externes qui utilisent Azure ou une installation PostgreSQL autonome pour le référentiel externe :
    
    - Utilisation d’Azure pour le référentiel externe
        
        Si vous utilisez Azure, vous devez vous assurer que l’extension pgvector est disponible au niveau du système d’exploitation et accessible à la liste d’autorisations du serveur PostgreSQL avant d’installer Tableau Server.Pour plus d’informations, consultez la documentation dans le [référentiel GitHub open source pgvector](https://github.com/pgvector/pgvector) et la documentation Azure pour plus de détails.
        
        ou
    - Utilisation d’une instance autonome de PostgreSQL pour le référentiel externe
        
        Si vous utilisez un référentiel externe autonome, les étapes dépendent du type et de la version de PostgreSQL dont vous disposez.Consultez la documentation de votre déclinaison particulière de PostgreSQL et la documentation du [référentiel GitHub open source pgvector](https://github.com/pgvector/pgvector).

Tous les autres scénarios d’installation et de mise à niveau ne nécessitent aucune étape supplémentaire.Suivez les étapes habituelles pour votre entreprise :

- [Installer et configurer Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/install_config_top.htm)
- [Installer Tableau Server avec le référentiel externe PostgreSQL](https://help.tableau.com/current/server-linux/fr-fr/server_external_repo_new_install.htm)
- [Présentation de la mise à niveau de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/upgrade.htm)
- [Mettre à niveau Tableau Server avec un référentiel externe pour une nouvelle version majeure de PostgreSQL](https://help.tableau.com/current/server-linux/fr-fr/server_external_repo_upgrade_postgres.htm)

## Compatibilité produit

Le tableau ci-dessous répertorie la version de PostgreSQL qui est prise en charge avec Tableau Server.Utilisez ce tableau pour déterminer la version de PostgreSQL à installer pour votre référentiel externe.

**Remarque :** la version de compatibilité maximale pour toute version de Tableau Server est la version majeure minimale ou toute mise à jour mineure de celle-ci. Par exemple, si la version compatible minimale de PostgreSQL est 17.7, la version compatible maximale est 17.x où <x> est égal ou supérieur à 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Versions de Tableau Server</th><th>Versions minimum compatibles avec PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16 <p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

## Qui peut le faire ?

Les administrateurs Tableau Server peuvent mettre à niveau et configurer Tableau Server.