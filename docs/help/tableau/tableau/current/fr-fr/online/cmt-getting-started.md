---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d439ea6073d36e7272255032a1fdacbb8590127a63145160c2c1db8d6dd55c99
title: Prise en main de Tableau Content Migration Tool
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/fr-fr/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a1271b9a3755e6aa41e1f0a2855d0fcb4611d65536e9b0de360ed074f82b343
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Démarrage de Tableau Content Migration Tool

Cet article vous aidera à démarrer avec Tableau Content Migration Tool. Il contient des liens vers d’autres articles sur les informations à préparer avant d’installer Content Migration Tool, ainsi que les étapes pour concevoir un plan de migration et mettre à niveau les installations existantes.

## Avant l’installation

### Exigences d’installation

Content Migration Tool ne peut être installé que sur les systèmes d’exploitation Windows. Avant l’installation, vous devez pouvoir vous connecter au site source de Tableau (le site depuis lequel vous migrez) et le site de destination (le site vers lequel vous migrez) sur l’ordinateur sur lequel Content Migration Tool est installé. Les sites source et cible doivent tous deux posséder une licence [Advanced Management](https://help.tableau.com/current/online/fr-fr/itm_intro.htm) valide. Pour plus d’informations sur l’installation et la mise à niveau de Content Migration Tool, consultez [Installer Tableau Content Migration Tool](https://help.tableau.com/current/online/fr-fr/cmt-install.htm).

### Compatibilité avec Tableau Cloud

Content Migration Tool 2022.2.1 et versions ultérieures prend en charge la migration de contenu pour tous les déploiements Tableau Cloud. Nous vous recommandons d’installer la version la plus récente depuis la page de téléchargements [Tableau Advanced Management](https://www.tableau.com/fr-fr/support/releases/advanced-management) pour tirer parti des dernières fonctionnalités et correctifs.

### Compatibilité avec Tableau Server

Content Migration Tool prend en charge la migration de contenu pour Tableau Server 2019.3 et versions ultérieures.

Le tableau répertorie les versions compatibles de Tableau Server en fonction de la version installée de l'Content Migration Tool.

| Version CMT | Tableau Server Version |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**Remarque :** si vous avez un déploiement Tableau Server, vous pouvez migrer le contenu entre les projets sur une installation Tableau Server et un site Tableau Cloud. Les deux sites doit posséder une licence Advanced Management valide.

### Compatibilité avec le contenu Tableau Server

L'Content Migration Tool prend en charge la migration des classeurs et des sources de données publiées enregistrées dans les huit versions les plus récentes de Tableau. Vous pouvez migrer les sources de données existantes, par contre seules les sources de données utilisant les types de connexion indiquées dans le tableau ci-dessous peuvent être changées et modifiées pendant la migration. Pour plus d’informations, consultez les transformations des sources de données dans [Plans de migration : Classeurs](https://help.tableau.com/current/online/fr-fr/cmt-plan_workbooks.htm) et [Plans de migration : Sources de données publiées](https://help.tableau.com/current/online/fr-fr/cmt-plan_datasources.htm).

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster Database</p><p>Box</p><p>Cloudera Hadoop</p><p>Fichier texte délimité</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google Drive</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum Database</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>Fichier de statistiques</p><p>Extrait Tableau</p><p>Source de données publiée Tableau</p><p>Teradata</p><p>Fichier texte</p><p>Connecteur de données Web</p><p>Autres bases de données (ODBC)</p></td></tr></tbody></table>

## Après l’installation

### Limitations lors de la migration du contenu

Avant de commencer, assurez-vous de bien comprendre les limitations qui s’appliquent à la migration de contenu à l’aide de l'Content Migration Tool. Pour plus d’informations, consultez [Limitations de la migration](https://help.tableau.com/current/online/fr-fr/cmt-migration_limitations.htm).

### Créer un plan de migration

L'Content Migration Tool vous guide tout au long de la migration de contenu entre les projets d’un même site, vers un nouveau site sur la même instance de Tableau Server, et vers des sites qui existent sur différentes instances de Tableau Server. Le plan que vous créez peut être sauvegardé et réutilisé pour des migrations futures. Pour plus d’informations, voir [Présentation du plan de migration](https://help.tableau.com/current/online/fr-fr/cmt-depl_plan_overview.htm).