---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b24cea3b93855ae2a573cdb18ee5cc343db67f74085563ef00b6b8af1e33b6df
title: Journal d’activité
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a997ffabd82bd29ad87b4ce4d84caff11d2fad7fa3f963b4e34cbd5d0f423a5c
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Journal d’activité

Si vous avez Tableau Server avec Advanced Management, les journaux d’activité sont enregistrés automatiquement à des fins d’analyse et d’audit détaillés.

Utilisez ces fichiers de journalisations pour :

- **Afficher et analyser les données d’événement :** Accédez aux données d’événement détaillées pour Tableau Server, capturez les informations de conformité et suivez les activités de vos sites. Tous les événements incluent un horodatage et l’ID de l’acteur, et le cas échéant, l’ID du contenu concerné.
- **Audit des modifications des autorisations :** Suivi et audit des modifications des autorisations, telles que l’ajout ou la suppression d’utilisateurs d’un groupe, le déplacement de contenu entre des projets et la modification explicite des autorisations de contenu. C’est essentiel pour la mise en œuvre de contrôles robustes à des fins de conformité.
- **Compléter les vues administratives :** Améliorez les informations fournies par les vues administratives pour suivre l’activité du site et les métriques d’utilisation. Vous pouvez intégrer les données du journal d’activité à des outils de surveillance, tels que Splunk ou Amazon EventBridge, pour interroger les champs du journal et répondre à des questions portant, par exemple, sur les 10 dernières actions effectuées par un utilisateur, la dernière personne ayant effectué un événement sur le contenu et la dernière action effectuée sur le contenu.

## Accès aux événements du journal d’activité

Les événements du journal d’activité sont stockés dans les dossiers `vizportal` et `vizqlserver` sur le disque dur local. Par défaut, les dossiers se trouvent dans `/var/opt/tableau/tableau_server/data/tabsvc/logs/` Dans chaque répertoire, vous trouverez des fichiers nommés `<process name>-cepp-canonical-events_*.log` qui enregistrent les événements et les opérations pour votre déploiement.

Pour obtenir une liste complète des événements du journal d’activité, consultez [Référence du type d’événement de site du journal d’activité](https://help.tableau.com/v0.0/server-linux/fr-ca/activity_log_schema.htm).

## Autres articles de cette section