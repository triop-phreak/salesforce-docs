---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b88a6ed090ab68564dca1c8abbdf9a619bb18e9de76f18d8b63626f704db601c
title: Ressources de développement - API REST
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cadb92295452b0e06020c5d05b4d21bd2d96478a8cd55ddf17ccc92b51c20a43
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Ressources de développement - API REST

Utilisez les API REST de Tableau Server pour automatiser et intégrer de manière transparente Tableau dans vos workflows existants. L’API REST de Tableau Server vous fournit un accès par programmation qui vous permet de travailler avec votre contenu, vos utilisateurs, vos sites et maintenant vos flux. Gérez la mise en service, les autorisations et la publication sur Tableau Server ou Tableau Cloudoud via HTTP. L’API REST vous donne accès aux fonctionnalités situées derrière les sources de données, les projets, les classeurs, les utilisateurs de site, les sites et les flux. Vous pouvez utiliser cet accès pour créer des applications personnalisées ou des scripts d’interactions avec les ressources du serveur.

L’API REST de Tableau prend en charge la fonctionnalité de flux suivante :

De nouveaux points de terminaison de flux ont été ajoutés pour prendre en charge la publication de flux, la programmation de flux, l’exécution de flux à la demande, la gestion des autorisations, le téléchargement de flux et autre. Pour obtenir la liste complète de tous les nouveaux points de terminaison API REST pour les flux, voir [Méthodes pour les flux](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_flow.htm).

En outre, les [points de terminaison existants](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref.htm) ont été mis à jour de manière à prendre en charge la fonctionnalité de flux, telle que la création de nouvelles programmations pour les flux, la création de nouveaux sites, la mise à jour des sites existants et la gestion des autorisations par défaut.

**Remarque** : la licence Data Management est requise lors de l’utilisation de l’API REST pour exécuter des flux.