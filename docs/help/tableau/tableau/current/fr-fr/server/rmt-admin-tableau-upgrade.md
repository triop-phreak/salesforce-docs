---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa9f0f5c05fdcbf0b466aebfb998dc27518d40cfe1d47db999f1a995364e1105
title: Mise à niveau de Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/fr-fr/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39c219902ff4e996274c0493891dc329929a92f6958d48eedfd59cf2c160cd23
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Mise à niveau de Tableau Server

Lors de la mise à niveau d’une installation Tableau Server surveillée par Tableau Resource Monitoring Tool, vous devez suivre quelques étapes supplémentaires.

## Vérifier que Resource Monitoring Tool prend en charge la nouvelle version de Tableau

Avant de mettre à niveau Tableau, assurez-vous que la version de Resource Monitoring Tool que vous avez installée prend en charge la version de Tableau vers laquelle vous effectuez la mise à niveau.

La manière la plus rapide de vérifier est de vous connecter à l’interface Web de Resource Monitoring Tool et d’accéder à l’écran _Admin_ | _Environments_. Modifiez l’environnement dans lequel vous effectuez la mise à niveau et dans la liste déroulante _Tableau Version_, cochez la version vers laquelle vous effectuez la mise à niveau.

## Arrêter les agents

Vous devez arrêter les agents Resource Monitoring Tool pendant la mise à niveau de Tableau Server. Suivez ces étapes sur chaque ordinateur de votre cluster Tableau Server :

1. Cliquez sur _Démarrer_, cliquez dans la zone de recherche, entrez `services.msc`, puis appuyez sur ENTRÉE.
2. Trouvez le service d’Agent Tableau Resource Monitoring Tool et cliquez dessus avec le bouton droit de la souris.
3. Cliquez sur _Arrêter_ dans le menu contextuel.

## Mettre à niveau Tableau Server

Suivez le processus habituel de mise à niveau de Tableau Server. Ce processus est décrit dans la [documentation de Tableau Server](https://help.tableau.com/current/server/fr-fr/upgrade.htm).

## Mettre à jour la version de Tableau dans Resource Monitoring Tool

1. Connectez-vous à l’interface Web de Resource Monitoring Tool.
2. Accédez à _Admin_ | _Environments_
3. Modifiez l’environnement que vous avez mis à niveau.
4. Modifiez la _Tableau Version_ en conséquence

## Redémarrer les agents

Une fois la mise à niveau terminée, vous êtes prêt à redémarrer les agents Resource Monitoring Tool. Suivez ces étapes sur chaque ordinateur de votre cluster Tableau Server :

1. Cliquez sur _Démarrer_, cliquez dans la zone de recherche, entrez `services.msc`, puis appuyez sur ENTRÉE.
2. Trouvez le service d’Agent Tableau Resource Monitoring Tool et cliquez dessus avec le bouton droit de la souris.
3. Cliquez sur _Démarrer_ dans le menu contextuel.

## Qui peut le faire ?

Pour installer l'Resource Monitoring Tool, vous devez remplir toutes les conditions suivantes :

- Autorisations d’administrateur sur la machine où vous installez Resource Monitoring Tool.
- Rôle sur le site d’administrateur Tableau Server.
- Compte administrateur Resource Monitoring Tool.