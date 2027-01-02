---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d867469be9dfd242f4a11f641865d0d7de4125dd8410192e8b78fde915d91ae
title: Actualiser les données de flux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_conductor_overview.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_conductor_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d881f72b97a40d3c98fa20fd179326fdbba228bc47463cd143bb1d2eb8acde89
description: Overview of keeping flow data fresh by running flows on a schedule.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Actualiser les données de flux

**Remarque :** le contenu de ce sujet est axé sur l’exécution des flux de manière programmée, ce qui nécessite Gestion des données avec Tableau Prep Conductor activé. Depuis la version 2020.4.1, vous n’avez plus besoin de Gestion des données pour créer et modifier les flux dans Tableau Server et Tableau Cloud, et vous pouvez exécuter vos flux manuellement.

Vous avez créé votre flux et nettoyé vos données, mais vous souhaitez maintenant partager votre jeu de données avec d’autres personnes et conserver ces données à jour. Vous pouvez exécuter manuellement vos flux dans Tableau Prep Builder et sur le Web, et publier un extrait dans Tableau Server, mais il existe maintenant une meilleure méthode.

Découvrez Tableau Prep Conductor, qui fait partie de Gestion des données, et disponible dans Tableau Server à compter de la version 2019.1 et dans Tableau Cloud. Si vous ajoutez cette option à votre installation [Tableau Server](https://help.tableau.com/current/server/fr-ca/prep_publishserver_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_conductor_online_intro.htm), vous pouvez utiliser Tableau Prep Conductor pour exécuter vos flux de manière programmée et conserver vos données de flux à jour.

Pour plus d’informations sur la configuration de Tableau Prep Conductor, consultez le contenu Tableau Prep Conductor dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/prep_publishserver_overview.htm) et de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_conductor_online_intro.htm).

Et depuis la version 2021.3, vous pouvez exécuter successivement jusqu’à 20 flux de manière programmée, à l’aide de la nouvelle option Tâches liées. Pour plus d’informations sur l’exécution de flux à l’aide de tâches liées, voir **Planifier des tâches liées** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks) ou de[Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks).

![La page de présentation de Tableau Prep Conductor sur le Web.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_conductor_overview.png)

**Remarque :** si Tableau Catalog est installé, vous pouvez également voir les avertissements sur la qualité des données pour vos données d’entrée de flux et visualiser l’impact en amont et en aval des champs de votre flux sur le nouvel onglet Lignage. Pour plus d’informations sur Tableau Catalog, consultez [À propos de Tableau Catalog](https://help.tableau.com/current/server/fr-ca/dm_catalog_overview.htm) dans l’aide de Tableau Server.

Avec Tableau Prep Conductor, vous pouvez effectuer les opérations suivantes :

- Configurer votre serveur ou votre site de manière à utiliser Tableau Prep Conductor
    
    - Activer ou désactiver Tableau Prep Conductor pour les sites individuels
    - Configurer les notifications par courriel pour les défaillances de flux, qu’elles soient exécutées sur demande ou sur programmation
    - Configurer les paramètres de délai d’expiration des flux
- Publier un flux depuis Tableau Prep Builder sur Tableau Server ou Tableau Cloud. Depuis la version 2020.4.1, vous n’avez plus besoin du module Gestion des données pour publier des flux sur le Web.
    
    **Remarque** : Depuis Tableau Cloud version 2026.2.4, en tant qu’utilisateur Creator, vous pouvez également téléverser des flux directement sur votre site. Pour plus d’informations, consultez [Gérer un flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_manage_flow.htm).
    
    - Téléverser des fichiers de données ou vous connecter directement à vos fichiers (Tableau Prep Builder uniquement) ou bases de données. Si vous vous connectez à des bases de données, vous pouvez soit intégrer les identifiants de la base de données, soit exiger une invite utilisateur.
        
        **Remarque :** si vous vous connectez à des fichiers de données via une connexion directe ou que vous publiez votre sortie de flux sur un partage de fichiers, les fichiers doivent se trouver dans un emplacement auquel Tableau Server peut accéder. Cette option n’est pas disponible pour les flux créés sur le Web. Pour plus d’informations, consultez [Étape 4 : Liste autorisée des emplacements d’entrée et de sortie](https://help.tableau.com/current/server/fr-ca/prep_conductor_configure_network_shares.htm) dans l’aide de Tableau Server.
    - Sélectionner une hiérarchie de projet lors de la publication de vos flux
    - Entrer des balises et une description pour aider les autres utilisateurs à trouver votre flux
- Gérer le flux
    
    - Définir les autorisations
    - Déplacer le flux vers un autre projet
    - Modifier le propriétaire du flux
    - Ajouter ou modifier des balises
    - Afficher l’historique des versions et restaurer le flux à une version précédente en le sélectionnant dans une liste
    - Marquer un flux comme favori et l’ajouter à votre liste de favoris
    - Modifier une connexion d’entrée et mettre à jour les identifiants
    - Afficher les sources de données créées à partir d’un flux et les relier au flux qui les a créées
- Créer des programmations pour exécuter vos flux ou exécuter vos programmations sur demande
    
    - Ajouter des tâches planifiées pour exécuter le flux et sélectionner les sorties de flux à mettre à jour
    - Ajouter des tâches liées planifiées pour exécuter plusieurs flux les uns après les autres
- Exécuter le flux sur demande sans programmation
- Surveiller le flux
    
    - Configurer les notifications d’alerte par courriel
    - Afficher les erreurs
    - Surveiller et redémarrer les flux suspendus
    - Afficher l’historique d’exécution
    - Utiliser les vues administratives

## Autres articles de cette section