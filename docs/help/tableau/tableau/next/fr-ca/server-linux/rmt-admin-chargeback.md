---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8419b29eb7de3cb05dd9e67728ad21f9deb330e73a8c78270d668e066951d06b
title: Rapports de rétrofacturation
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/rmt-admin-chargeback.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/rmt-admin-chargeback.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7957c70fd64315aee82229eb9967588bd3e0e50b312324fe65a3119e07e41d2c
description: Use chargeback reports to show Tableau usage per project or site in RMT.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Rapports de rétrofacturation

Les rapports de rétrofacturation montrent l’utilisation par projet ou par site et sont disponibles pour les utilisateurs autorisés sur le menu _Admin_. Le rapport est généré sous la forme d’un classeur Tableau à l’aide d’un extrait généré, ce qui vous permet de modifier l’état ou de réutiliser l’extrait selon vos besoins.

La feuille de calcul _Vue d’ensemble de rétrofacturation_ présente une ventilation de diverses métriques en fonction du site et/ou du projet :

![Présentation](/tableau/next/fr-ca/server-linux/fr-ca/Img/rmt-rpts-chgback_overview.png)

Présentation

Vous pouvez personnaliser les montants en dollars à l’aide du champ de coût total et en ajustant les pondérations de coût pour chaque métrique.

Cliquez sur un projet ou un site pour accéder à un rapport détaillé personnalisé sous forme de facture pour ce projet/site :

![Détail](/tableau/next/fr-ca/server-linux/fr-ca/Img/rmt-rpts-chgback_detail.png)

Détail

## Sécurité

L’accès des utilisateurs est contrôlé par l’intermédiaire du rôle de serveur _Générer des rapports de rétrofacturation_.

## Génération de données

Les données du rapport de rétrofacturation sont regroupées au niveau quotidien, et les métriques suivantes sont incluses dans l’ensemble de données :

| Métrique | Description |
| --- | --- |
| Utilisation des fichiers d’extrait | La taille, en kilo-octets, des fichiers d’extrait est collectée une fois par jour. Pour le rapport par défaut, il s’agit simplement du total sur la période donnée à des fins de ratio/comparaison entre les projets/sites. |
| Durée des requêtes d’extrait | La durée totale, en millisecondes, par jour d’exécution de requêtes concernant des fichiers d’extrait. |
| Durée des tâches d’actualisation d’extrait | La durée totale, en millisecondes, par jour d’exécution des tâches d’actualisation d’extrait en arrière-plan. |
| Durée des requêtes | La durée totale, en millisecondes, par jour d’exécution des requêtes. Ceci inclut les requêtes d’extraits et les requêtes autres que d’extraits. |
| Durée des demandes de vue | La durée totale, en millisecondes, par jour d’exécution des demandes de rendu de vues. Ceci inclut la durée de toutes les requêtes de données qui bloquaient le rendu de la vue. |

### Qui peut le faire?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement**.