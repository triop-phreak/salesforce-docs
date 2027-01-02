---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d13db0bc79f5832a8c1fe55a87e9c248a486064e1adccb881c87a3be0c310b54
title: Résoudre les problèmes liés aux avertissements d’utilisation de l’espace disque des tables de messagerie
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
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