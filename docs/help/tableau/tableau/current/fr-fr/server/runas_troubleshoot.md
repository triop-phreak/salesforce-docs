---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 071477e9b9b69d18361f2be3853ea28894c151ea979db2b4554f41de2efc8a07
title: Résoudre les problèmes liés au compte Exécuter en tant qu’utilisateur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/fr-fr/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e1e1fd9e468f28ca96dd33f88a91e22279709a2f7b381512327314c81bdb98a
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés au compte Exécuter en tant qu’utilisateur

Comme discuté dans la rubrique [Compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-fr/runas.htm), Tableau Server a besoin d’un accès de type administrateur sur l’ordinateur sur lequel il est installé. De ce fait, lorsque vous mettez à jour le compte Exécuter en tant que service, un processus d’arrière-plan configure les autorisations sur l’ordinateur Tableau pour ce compte. Toutefois, dans certains scénarios de déploiement complexes, vous devrez peut-être vérifier ou configurer manuellement les autorisations Exécuter en tant que service sur l’ordinateur Tableau Server local. Utilisez cette section pour vérifier la manière dont les autorisations sont configurées sur les ordinateurs exécutant Tableau Server sur votre déploiement. Cette section décrit également les procédures de configuration des autorisations et des politiques de sécurité pour le compte Exécuter en tant que service.

## Autres articles de cette section