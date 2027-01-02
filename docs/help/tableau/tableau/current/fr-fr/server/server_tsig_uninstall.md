---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2aeefe551a992e842cae2a56835272dc8ddddca61d30505915eae5e8b062ee59
title: Désinstaller Tableau Server Independent Gateway
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/fr-fr/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 847f550ca30579f68ce1e7e17d97866d0b27d37add56dc7a736d046cc6092cd7
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Désinstaller Tableau Server Independent Gateway

Cette rubrique vous guide tout au long du processus de désinstallation de la passerelle indépendante Tableau Server.

## Désinstallation d’Independent Gateway

La désinstallation d’Independent Gateway est un processus en deux étapes :

1. Désactivez l’instance Independent Gateway dans Tableau Server à l’aide de TSM.
    
    Pour désactiver Independent Gateway dans Tableau Server, exécutez cette commande à l’invite de commande du nœud Tableau Server initial :
    
    tsm topology external-services gateway disable
2. Désinstallez l’instance Independent Gateway que vous mettez à niveau à partir de l’ordinateur sur lequel elle s’exécute.
    
    Pour désinstaller Independent Gateway d’un ordinateur Windows, exécutez le programme d’installation et sélectionnez Désinstaller. Une fois le programme d’installation terminé, Independent Gateway est désinstallé.

Pour désinstaller une instance Independent Gateway, supprimez-la du cluster de serveurs à l’aide de TSM, puis, après que Tableau Server est entièrement reconfiguré, désinstallez Independent Gateway de l’ordinateur sur lequel il a été installé. Lorsque vous utilisez TSM pour supprimer l’instance de Tableau Server, TSM n’envoie plus aucune communication à l’instance Independent Gateway si bien qu’elle n’est pas au courant des modifications de configuration. Par contre, Independent Gateway continue de répondre en fonction de la dernière configuration connue et Tableau Server continue d’accepter ces réponses. Vous devez également supprimer l’instance Independent Gateway de l’ordinateur sur lequel elle s’exécute.