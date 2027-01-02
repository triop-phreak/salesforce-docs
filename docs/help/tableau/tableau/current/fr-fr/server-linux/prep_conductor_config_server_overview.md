---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40c1e1c4ed6ee02af8f61cddf5447bd9add8df84351a6da817f4ec560ba1076a
title: Activer et configurer Tableau Prep Conductor sur Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdfbb68ab68b4ad04fedcf6c8b1f12ac2728d392378dbffe4d2bd57abe5d5ef5
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Activer et configurer Tableau Prep Conductor sur Tableau Server

_Pris en charge à partir de Tableau Server version 2019.1._

La licence Tableau Prep Conductor est octroyée par le biais du module Data Management, pour un déploiement individuel qui est basé sur les utilisateurs ou basé sur les cœurs. Un déploiement comprend une installation Tableau Server de production sous licence et des installations Tableau Server hors production sous licence qui prennent en charge l’installation de production. Pour plus d’informations sur le déploiement, consultez le [Guide de déploiement de Tableau](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_welcome.htm).

Pour plus d’informations sur le fonctionnement des licences Tableau Prep Conductor, consultez [Gestion des licences Data Management](https://help.tableau.com/current/server-linux/fr-fr/dm_license.htm).

### Topologie du serveur

Lorsque vous installez Tableau Server et activez Tableau Prep Conductor à l’aide de la clé produit Data Management, Tableau Prep Conductor est automatiquement activé par défaut par le programme d’installation.

Pour les installations distribuées, par défaut, une instance de Tableau Prep Conductor est activée sur n’importe quel nœud équipé du backgrounder. Dans l’exemple ci-dessous, Tableau Prep Conductor est activé sur les nœuds 2 et 3 où les backgrounders sont également activés, mais pas sur les nœuds 1,4, et 5.

![La page État de Tableau Server affichant Tableau Prep Conductor activé sur les nœuds 2 et 3 où les backgrounders sont également activés, mais pas sur les nœuds 1, 4 et 5.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_conductor_multinode.png)

Vous trouverez ci-après une représentation visuelle de ce workflow :

![Un organigramme qui vous guide tout au long du processus d’installation et de configuration d’un nouveau Tableau Server, ainsi que de mise à niveau d’un serveur existant.](/tableau/current/fr-fr/server-linux/fr-fr/Img/prep_conductor_config_server_workflow.png)

## Étape suivante :

Nouvelles installations Tableau Server : [Étape 1 (Nouvelle installation) : Installer Tableau Server avec Tableau Prep Conductor](https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_new_install.htm)

Installations Tableau Server existantes : [Étape 1 (Installation existante) : Tableau Prep Conductor](https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_add_to_existing_install.htm)

### Qui peut le faire ?

Les administrateurs de serveur peuvent installer Tableau Server et activer Tableau Prep Conductor.

Les paramètres au niveau du serveur peuvent être configurés par les administrateurs de Tableau Server et les paramètres au niveau du site peuvent être configurés par et les administrateurs Tableau Server et de site.

## Autres articles de cette section