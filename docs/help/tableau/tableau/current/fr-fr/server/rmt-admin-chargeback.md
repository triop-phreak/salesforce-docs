---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 825f369128d14d932af0aaddb6b707bd81e8e55c49fe64b8ebbafbf51ebabad6
title: Rapports de rétrofacturation
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/current/server/fr-fr/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2bf61776d496bae68eb22f589bbf01273bc3d4c54c8fc2b4c3d15552b3565cc4
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Rapports de rétrofacturation

Les rapports de rétrofacturation montrent l’utilisation par projet ou par site et sont disponibles pour les utilisateurs autorisés via le menu _Admin_. Le rapport est généré sous la forme d’un classeur Tableau à l’aide d’un extrait généré, ce qui vous permet de modifier l’état ou de réutiliser l’extrait selon vos besoins.

La feuille de calcul _Vue d’ensemble de rétrofacturation_ présente une ventilation de diverses métriques en fonction du site et/ou du projet :

![Présentation](/tableau/current/fr-fr/server/fr-fr/Img/rmt-rpts-chgback_overview.png)

Présentation

Vous pouvez personnaliser les montants en dollars à l’aide du champ de coût total et en ajustant les pondérations de coût pour chaque métrique.

Cliquez sur un projet ou un site pour accéder à un rapport détaillé personnalisé sous forme de facture pour ce projet/site :

![Détail](/tableau/current/fr-fr/server/fr-fr/Img/rmt-rpts-chgback_detail.png)

Détail

## Sécurité

L’accès des utilisateurs est contrôlé par l’intermédiaire du rôle de serveur _Générer des rapports de rétrofacturation_.

## Génération de données

Les données du rapport de rétrofacturation sont regroupées au niveau quotidien, et les métriques suivantes sont incluses dans l’ensemble de données :

| Métrique | Description |
| --- | --- |
| Utilisation des fichiers d’extrait | La taille, en kilo-octets, des fichiers d’extrait est collectée une fois par jour. Pour le rapport par défaut, il s’agit simplement du total sur la période donnée à des fins de ratio/comparaison entre les projets/sites. |
| Durée des requêtes d’extrait | La durée totale, en millisecondes, par jour d’exécution de requêtes concernant des fichiers d’extrait. |
| Durée des tâches d’actualisation d’extrait | La durée totale, en millisecondes, par jour d’exécution des tâches d’actualisation d’extrait en arrière-plan. |
| Durée des requêtes | La durée totale, en millisecondes, par jour d’exécution des requêtes. Ceci inclut les requêtes d’extraits et les requêtes autres que d’extraits. |
| Durée des demandes de vue | La durée totale, en millisecondes, par jour d’exécution des demandes de rendu de vues. Ceci inclut la durée de toutes les requêtes de données qui bloquaient le rendu de la vue. |

### Qui peut le faire ?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement**.