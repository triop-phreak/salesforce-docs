---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f05bd386a55240d4f7d17ff089493cf9e041cbc6f0ac0c7173137c70b4806af9
title: Activer et configurer Tableau Prep Conductor sur Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27050b4e00aaf3a5edb3e43d6d8143db1d788b3387939ed9ca78db6a146fb1a2
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Activer et configurer Tableau Prep Conductor sur Tableau Server

_Pris en charge sur Tableau Server version 2019.1 et ultérieure._

La licence Tableau Prep Conductor est octroyée par le biais de Gestion des données, pour un déploiement individuel qui est basé sur les utilisateurs ou basé sur les cœurs. Un déploiement comprend une installation Tableau Server de production sous licence et des installations Tableau Server hors production sous licence qui prennent en charge l’installation de production. Pour plus d’informations sur le déploiement, consultez le [Guide de déploiement de Tableau](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_welcome.htm).

Pour plus d’informations sur le fonctionnement des licences Tableau Prep Conductor, consultez [Obtenir une licence Gestion des données](https://help.tableau.com/v0.0/server-linux/fr-ca/dm_license.htm).

### Topologie du serveur

Lorsque vous installez Tableau Server et activez Tableau Prep Conductor à l’aide de la clé produit Gestion des données, Tableau Prep Conductor est automatiquement activé par défaut par le programme d’installation.

Pour les installations distribuées, par défaut, une instance de Tableau Prep Conductor est activée sur n’importe quel nœud équipé du gestionnaire de processus en arrière-plan. Dans l’exemple ci-dessous, Tableau Prep Conductor est activé sur les nœuds 2 et 3 où les gestionnaires de processus en arrière-plan sont également activés, mais pas sur les nœuds 1,4, et 5.

![La page d’état de Tableau Server qui montre que Tableau Prep Conductor est activé sur les nœuds 2 et 3 où les gestionnaires de processus en arrière-plan sont également activés, mais pas sur les nœuds 1,4, et 5.](/tableau/next/fr-ca/server-linux/fr-ca/Img/prep_conductor_multinode.png)

Vous trouverez ci-après une représentation visuelle de ce workflow :

![Un organigramme qui vous présente le processus d’installation et de configuration d’un nouveau Tableau Server, ainsi que de mise à niveau d’un serveur existant.](/tableau/next/fr-ca/server-linux/fr-ca/Img/prep_conductor_config_server_workflow.png)

## Étape suivante :

Nouvelles installations Tableau Server : [Étape 1 (Nouvelle installation) : Installer Tableau Server avec Tableau Prep Conductor](https://help.tableau.com/v0.0/server-linux/fr-ca/prep_conductor_new_install.htm)

Installations Tableau Server existantes : [Étape 1 (Installation existante) : Tableau Prep Conductor](https://help.tableau.com/v0.0/server-linux/fr-ca/prep_conductor_add_to_existing_install.htm)

### Qui peut le faire?

Les administrateurs de serveur peuvent installer Tableau Server et activer Tableau Prep Conductor.

Les paramètres au niveau du serveur peuvent être configurés par les administrateurs de Tableau Server et les paramètres au niveau du site peuvent être configurés par et les administrateurs Tableau Server et de site.

## Autres articles de cette section