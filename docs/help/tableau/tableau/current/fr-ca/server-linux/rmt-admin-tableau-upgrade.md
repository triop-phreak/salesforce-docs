---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99ccc95b0c561ee708aad63771c29af94e434c108a4f179b19b50c630c7fd3d5
title: Mise à niveau de Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c251c6c61541a1514aec764bbc522e8bda756f56bd5b19a212aabfce1971770d
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Mise à niveau de Tableau

Lors de la mise à niveau d’une installation Tableau Server surveillée par Tableau Resource Monitoring Tool, vous devez suivre quelques étapes supplémentaires.

## Vérifier que Resource Monitoring Tool prend en charge la nouvelle version de Tableau

Avant de mettre à niveau Tableau, assurez-vous que la version de Resource Monitoring Tool que vous avez installée prend en charge la version de Tableau vers laquelle vous effectuez la mise à niveau.

La manière la plus rapide de vérifier est de vous connecter à l’interface Web de Resource Monitoring Tool et d’accéder à l’écran _Admin_ | _Environments_. Modifiez l’environnement dans lequel vous effectuez la mise à niveau et dans la liste déroulante _Tableau Version_, cochez la version vers laquelle vous effectuez la mise à niveau.

## Arrêter les agents

Vous devez arrêter les agents Resource Monitoring Tool pendant la mise à niveau de Tableau Server. Suivez ces étapes sur chaque ordinateur personnel de votre groupement Tableau Server :

Exécutez la commande suivante en tant qu’utilisateur `tabrmt-master` :

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## Mettre à niveau Tableau Server

Suivez le processus habituel de mise à niveau de Tableau Server. Ce processus est décrit dans la [documentation de Tableau Server](https://help.tableau.com/current/server/fr-ca/upgrade.htm).

## Mettre à jour la version de Tableau dans Resource Monitoring Tool

1. Connectez-vous à l’interface Web de Resource Monitoring Tool.
2. Accédez à _Admin_ _Environments_
3. Modifiez l’environnement que vous avez mis à niveau.
4. Modifiez la _Tableau Version_ en conséquence

## Redémarrer les agents

Une fois la mise à niveau terminée, vous êtes prêt à redémarrer les agents Resource Monitoring Tool. Suivez ces étapes sur chaque ordinateur personnel de votre groupement Tableau Server :

Exécutez la commande suivante en tant qu’utilisateur `tabrmt-master` :

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## Qui peut le faire?

Pour installer l’Resource Monitoring Tool, vous devez remplir toutes les conditions suivantes :

- Accès sudo complet pour l’utilisateur sur la machine que vous Resource Monitoring Toolinstallez.
- Rôle sur le site d’administrateur Tableau Server.
- Compte administrateur Resource Monitoring Tool.