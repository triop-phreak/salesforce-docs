---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fb534fb21d76062754a3bf7cf3a46b3669987b7c1fbe7953048884bcbf6a00e
title: Journal d’activité
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server/fr-fr/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2d1f32ab768c6d7b1bd495aa77c51239f1250db406c9f69f7f1362156280fd5
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Journal d’activité

Si vous utilisez Tableau Server avec Advanced Management, les fichiers du journal d’activité sont automatiquement enregistrés en vue d’une analyse et d’un audit détaillés.

Utilisez ces fichiers journaux pour :

- **Afficher et analyser les données d’événement :** accédez aux données détaillées des événements pour Tableau Server, en capturant les informations de conformité et en suivant les activités sur vos sites.Tous les événements incluent un horodatage et l’identifiant de l’acteur, et, le cas échéant, l’identifiant du contenu affecté.
- **Modifications des autorisations d’audit :** suivez et auditez les modifications des autorisations, telles que l’ajout ou la suppression d’utilisateurs d’un groupe, le déplacement de contenu entre des projets et la modification explicite des autorisations de contenu.Ces opérations sont essentielles pour mettre en œuvre des contrôles robustes à des fins de conformité.
- **Compléter les vues administratives :** améliorez les informations fournies par les vues administratives pour suivre l’activité du site et les métriques d’utilisation.Vous pouvez intégrer les données du journal d’activité à des outils de surveillance, tels que Splunk ou Amazon EventBridge, pour interroger les champs du journal et répondre à des questions de ce type : quelles sont les 10 dernières actions effectuées par un utilisateur, qui a effectué un dernier événement sur le contenu et quelle a été la dernière action sur le contenu.

## Accéder aux événements du journal d’activité

Les événements du journal d’activité sont stockés dans les dossiers `vizportal` et `vizqlserver` sur le disque dur local.Par défaut, les dossiers se trouvent à l’emplacement `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc\logs\`.Dans chaque répertoire, vous trouverez les fichiers nommés `<process name>-cepp-canonical-events_*.log` qui enregistrent les événements et les opérations de votre déploiement.

Pour une liste compète des événements du journal d’activité, consultez [Référence des types d’événements de site dans le journal d’activité](https://help.tableau.com/current/server/fr-fr/activity_log_schema.htm).

## Autres articles de cette section