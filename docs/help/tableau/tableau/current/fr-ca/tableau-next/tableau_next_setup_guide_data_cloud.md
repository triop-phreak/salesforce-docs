---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d19069d340e2826774c8aaa54a951462a620b9a0f5d172aeef1d00293a1c310b
title: "Étape 6 : Connecter, transformer et harmoniser les données dans Data Cloud"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad99818dccef351584cec551fddb6d25ed4f506938f69c6e50c4217c459c6c11
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 6 : Connecter, transformer et harmoniser les données dans Data Cloud

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape?** Les utilisateurs disposant d’un ensemble d’autorisations Architecte Data Cloud.

**À propos de cette étape :** Tableau Next s’appuie sur les données provenant de Data Cloud. Avant de pouvoir utiliser toutes les fonctionnalités de Tableau Next, vous avez besoin de données avec lesquelles travailler. Cependant, ces étapes n’ont pas besoin d’être effectuées dans le cadre de la configuration.

**Remarque :** Data Cloud est un produit à part entière, complexe et puissant. Comme Data Cloud et Tableau Next ne peuvent pas fonctionner sans données dans Data Cloud, les étapes générales pour l’ajout de données à Data Cloud sont énumérées. Les informations sur cette page sont de nature générale et ne sont pas censées être complètes pour la mise en œuvre. Consultez la documentation détaillée pour connaître les étapes et les détails complets.

### Introduire les données dans Data Cloud

**Pourquoi?** Pour la prise en main de Data Cloud, vous connectez une source de données. Pendant l’ingestion des données, les données sont introduites dans Data Cloud sous leur forme d’origine et stockées dans un objet de lac de données (DLO).

Comment s’y prendre

1. [Planifier votre stratégie Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm).
2. [Connexion aux données](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm).

En savoir plus : [Comprendre les termes des données Salesforce](https://help.tableau.com/current/online/fr-ca/tableau_next_sf_datacloud_terms.htm)

### Configurer des objets de modèle de données (DMO)

**Pourquoi?** Créer, afficher et gérer des objets de modèle de données (DMO). Les DMO sont essentiels pour Data Cloud. Familiarisez-vous avec les définitions, les concepts et les ressources liés aux DMO avant de les créer ou de les utiliser.

Comment s’y prendre

1. [Préparer et modéliser les données](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm).
2. [Créer, afficher et gérer des DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm).

## Créer un modèle sémantique

**Pourquoi?** Sémantique Tableau est une nouvelle couche Data Cloud qui vous permet de définir, de gouverner et d’interroger toutes vos métriques métier. Sémantique Tableau s’appuie sur les sources de données de Data Cloud et constitue la base de toutes les expériences utilisateur qui utilisent les données provenant de Data Cloud. Elle est appliquée sur toutes les sources de données auxquelles vous vous connectez ou que vous ingérez dans Data Cloud, et constitue une source de vérité unique pour toutes vos couches de consommation.

Comment s’y prendre

1. Dans Data Cloud, dans l’onglet Couche sémantique, cliquez sur **Nouveau modèle**.
2. Sélectionnez **Démarrer avec un nouveau modèle**, puis cliquez sur **Suivant**.
3. Sélectionnez les objets de données pour votre modèle sémantique.
4. Décochez tous les champs que vous ne souhaitez pas inclure dans le modèle sémantique.
5. Cliquez sur **Suivant**, puis entrez les informations du modèle.
6. Donnez un nom descriptif et un nom d’API au modèle, et entrez une description facultative. Vous ne pouvez pas modifier le nom de l’API une fois le modèle créé.
7. Cliquez sur **Créer**.
8. Une fois le modèle créé, vous pouvez ajouter des objets de données et modifier les définitions.

En savoir plus : [Créer un modèle sémantique dans Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## Activer la préparation de l’agent analytique

**Pourquoi?** Facultatif, mais obligatoire pour Concierge. Effectuez cette tâche pour vérifier l’état de préparation du modèle et l’identifier comme étant mature et prêt à être utilisé par l’agent analytique.

Comment s’y prendre

1. Dans Data Cloud, dans l’onglet Couche sémantique, sélectionnez le modèle sémantique concerné en cliquant sur son nom.
2. Dans le générateur de modèles sémantiques, cliquez sur l’icône en forme de presse-papiers ![Une icône en forme de presse-papiers.](/tableau/current/fr-ca/tableau-next/fr-ca/Img/TabNext_Analytics_Agent_Readiness.png). L’écran Préparation de l’agent analytique s’ouvre.
3. Lisez chaque élément de la liste de contrôle. En fonction de votre jugement, cochez la case de chaque élément pour confirmer que le modèle sémantique répond aux critères recommandés.
4. Le bouton Activer devient actif une fois toutes les cases cochées.
5. Le générateur de modèles sémantiques affiche une infobulle indiquant qu’un agent analytique peut répondre aux questions concernant ce modèle sémantique.

En savoir plus : [Activer la préparation de l’agent analytique](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## Vous avez terminé!

Félicitations! Vous avez introduit des données dans Data Cloud, configuré un objet de modèle de données et créé un modèle sémantique pour ajouter un contexte métier à vos données.

_Passez à_ [Étape 7 : Création de Tableau Next](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_build.htm)

## Ressources

- [Connexion aux données](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm) dans Data Cloud
- Vidéo : [Guide de démarrage rapide de Data Cloud](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead : [Configuration de Data Cloud pour les administrateurs système](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [Prise en main de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Limites et directives de Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead : [Accéder à la configuration](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- Feuille de calcul : [Liste de contrôle et considérations pour Data Cloud](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) (pdf)

- [Data Cloud : Connecteurs et intégrations](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) (liste complète des connecteurs natifs disponibles, des services de connecteurs, des intégrations et des données d’entreprise)
- [Configurer et gérer Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)