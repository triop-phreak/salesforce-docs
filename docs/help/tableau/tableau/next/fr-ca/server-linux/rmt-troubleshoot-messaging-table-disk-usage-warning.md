---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2127e80db13325e571073f4fe3c71ab5a1b966c1b7fc322fc80266bad0d6d21f
title: Résoudre les problèmes liés aux avertissements d’utilisation de l’espace disque des tables de messagerie
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4593631d1a07c40438ef008384466dfedb4e7e82ad8b837ae4313fadfb65c7a
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés aux avertissements d’utilisation de l’espace disque des tables de messagerie

Dans de rares cas, un avertissement concernant l’utilisation de l’espace disque peut apparaître sur la ligne de commande après l’exécution de la commande `rmtadmin status` :

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

Un message s'affiche lorsque l’espace disque atteint ou dépasse le seuil d’avertissement de 4 Go.

En général, la base de données nettoie automatiquement les tables inutiles, mais si cet avertissement s’affiche, procédez comme suit pour nettoyer les tables manuellement :

1. Arrêter le serveur RMT :
    
    rmtadmin stop
2. Démarrer le service de base de données :
    
    rmtadmin start --db
3. Nettoyer les tables inutiles :
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. Démarrer le serveur RMT :
    
    rmtadmin start

## Qui peut le faire?

Vous devez être un administrateur Resource Monitoring Tool afin d’exécuter les commandes nécessaires.