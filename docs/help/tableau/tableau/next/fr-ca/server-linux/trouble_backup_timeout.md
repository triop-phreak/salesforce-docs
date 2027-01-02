---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d811aa549ad2b7a409df84dd44f645ed2d6c672673469f7e35bae49ce4b290d
title: Résoudre les problèmes de sauvegarde Tableau Services Manager (TSM)
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/trouble_backup_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/trouble_backup_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff257e654636403511ae8db27c33c6487e10908616d6ca142d75ab2766182b0e
description: Troubleshoot TSM backup failures on Tableau Server.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes de sauvegarde Tableau Services Manager (TSM)

## La sauvegarde ne démarre pas parce que les services ne démarrent pas

Lorsque vous sauvegardez Tableau Server, l’une des premières étapes consiste à vérifier que les services clés sont en cours d’exécution et, si ce n’est pas le cas, de les démarrer. Si ces services ne peuvent pas être démarrés :

- Référentiel actif
- stockage de fichiers
- Contrôleur de grappe

Toute tentative de sauvegarde de Tableau Server échoue avec l’une des erreurs suivantes :

An error occurred starting one or more of the following services: Active Repository, File Store, Cluster Controller.

One or more of the following services did not start in a timely fashion: Active Repository, File Store, Cluster Controller.

Pour sauvegarder Tableau Server, assurez-vous que ces processus peuvent démarrer.