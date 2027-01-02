---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1907a2d086d354566e36477af251e7544280fbc1c7dd0d68ac93f089d87014c
title: Avertissements concernant l’utilisation de l’espace disque des tables pour les messages de dépannage
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e80f23900193b40bc574fd49d772470ce3a673ece3f26f8bc90344883e19d440
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Avertissements concernant l’utilisation de l’espace disque des tables pour les messages de dépannage

Dans de rares situations, vous pouvez voir un avertissement concernant l’utilisation de l’espace disque sur la ligne de commande après avoir exécuté la commande `rmtadmin status` :

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

Un message s’affiche lorsque l’espace disque atteint ou dépasse le seuil d’avertissement de 4 Go.

La base de données nettoie généralement automatiquement les tables inutiles, mais si cet avertissement s’affiche, suivez les étapes suivantes pour nettoyer les tables manuellement :

1. Arrêtez le Serveur RMT :
    
    rmtadmin stop
2. Démarrez le service de base de données :
    
    rmtadmin start --db
3. Nettoyez les tables inutiles :
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. Démarrez le Serveur RMT :
    
    rmtadmin start

## Qui dispose des autorisations nécessaires ?

Vous devez être un administrateur Resource Monitoring Tool pour pouvoir exécuter les commandes nécessaires.