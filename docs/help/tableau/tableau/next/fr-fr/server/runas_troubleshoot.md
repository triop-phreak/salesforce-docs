---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 664156fedaad817b372eb4acdd8b7e344063c7783a89282a07648233f66cd3e4
title: Résoudre les problèmes liés au compte Exécuter en tant qu’utilisateur
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf8815aacf0f4a1dead4a4b74862816489952442cbb74f7bdfdbd43f5eae61bf
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés au compte Exécuter en tant qu’utilisateur

Comme discuté dans la rubrique [Compte Exécuter en tant que service](https://help.tableau.com/v0.0/server/fr-fr/runas.htm), Tableau Server a besoin d’un accès de type administrateur sur l’ordinateur sur lequel il est installé. De ce fait, lorsque vous mettez à jour le compte Exécuter en tant que service, un processus d’arrière-plan configure les autorisations sur l’ordinateur Tableau pour ce compte. Toutefois, dans certains scénarios de déploiement complexes, vous devrez peut-être vérifier ou configurer manuellement les autorisations Exécuter en tant que service sur l’ordinateur Tableau Server local. Utilisez cette section pour vérifier la manière dont les autorisations sont configurées sur les ordinateurs exécutant Tableau Server sur votre déploiement. Cette section décrit également les procédures de configuration des autorisations et des politiques de sécurité pour le compte Exécuter en tant que service.

## Autres articles de cette section