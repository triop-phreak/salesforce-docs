---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef3d02cec13f5a8ebda6e53bee2409070e10cb7bd69357595a6d36c9aca8b0aa
title: Résoudre les problèmes liés au compte Exécuter en tant qu’utilisateur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/fr-ca/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86361c15b9dac8d5237f52fdaeddfade779c4ce6c646deaf72998b7a1bdcd0e3
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés au compte Exécuter en tant qu’utilisateur

Comme discuté dans la rubrique [Compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-ca/runas.htm), Tableau Server a besoin d’un accès de type administrateur sur l’ordinateur sur lequel il est installé. De ce fait, lorsque vous mettez à jour le compte Exécuter en tant que service, un processus en arrière-plan configure les autorisations sur l’ordinateur Tableau pour ce compte. Toutefois, dans certains scénarios de déploiement complexes, vous devrez peut-être vérifier ou configurer manuellement les autorisations Exécuter en tant que service sur l’ordinateur Tableau Server local. Utilisez cette section pour vérifier la manière dont les autorisations sont configurées sur les ordinateurs exécutant Tableau Server sur votre déploiement. Cette section décrit également les procédures de configuration des autorisations et des politiques de sécurité pour le compte Exécuter en tant que service.

## Autres articles de cette section