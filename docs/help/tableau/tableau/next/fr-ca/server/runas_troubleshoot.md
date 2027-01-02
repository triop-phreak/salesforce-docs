---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17d504ef58cfdfc030ecc19fd4dc3378098dbf2c18ba3bc2c522870c6d3f4be5
title: Résoudre les problèmes liés au compte Exécuter en tant qu’utilisateur
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c43c46c03ba65a4d02894c049b3eeec434cfca205cd9d1e235f09369aa11ea0d
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés au compte Exécuter en tant qu’utilisateur

Comme discuté dans la rubrique [Compte Exécuter en tant que service](https://help.tableau.com/v0.0/server/fr-ca/runas.htm), Tableau Server a besoin d’un accès de type administrateur sur l’ordinateur sur lequel il est installé. De ce fait, lorsque vous mettez à jour le compte Exécuter en tant que service, un processus en arrière-plan configure les autorisations sur l’ordinateur Tableau pour ce compte. Toutefois, dans certains scénarios de déploiement complexes, vous devrez peut-être vérifier ou configurer manuellement les autorisations Exécuter en tant que service sur l’ordinateur Tableau Server local. Utilisez cette section pour vérifier la manière dont les autorisations sont configurées sur les ordinateurs exécutant Tableau Server sur votre déploiement. Cette section décrit également les procédures de configuration des autorisations et des politiques de sécurité pour le compte Exécuter en tant que service.

## Autres articles de cette section