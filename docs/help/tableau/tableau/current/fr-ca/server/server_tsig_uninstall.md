---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28a5b8c6d5db41e1ce3b2bff40104eb9115bebddf533e9ce6fcdc24b440abb83
title: Désinstaller Tableau Server Independent Gateway
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6a4aed31d09e3485d10f91e995995c088ec259e6b205112286ca537c7c8fbef
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Désinstaller Tableau Server Independent Gateway

Cette rubrique vous guide tout au long du processus de désinstallation de Tableau Server Independent Gateway.

## Désinstallation d’Independent Gateway

La désinstallation d’Independent Gateway est un processus en deux étapes :

1. Désactivez l’instance d’Independent Gateway dans Tableau Server à l’aide de TSM.
    
    Pour désactiver Independent Gateway dans Tableau Server, exécutez cette commande à l’invite de commande du nœud Tableau Server initial :
    
    tsm topology external-services gateway disable
2. Désinstallez l’instance d’Independent Gateway que vous mettez à niveau à partir de l’ordinateur sur lequel elle s’exécute.
    
    Pour désinstaller Independent Gateway d’un ordinateur Windows, exécutez le programme d’installation et sélectionnez Désinstaller. Une fois le programme d’installation terminé, Independent Gateway a été désinstallé.

Pour désinstaller une instance d’Independent Gateway, supprimez-la du groupement de serveurs à l’aide de TSM, puis, une fois Tableau Server entièrement reconfiguré, désinstallez Independent Gateway de l’ordinateur sur lequel il a été installé. Lorsque vous utilisez TSM pour supprimer l’instance de Tableau Server, TSM n’envoie plus aucune communication à l’instance d’Independent Gateway, de sorte que Independent Gateway n’est pas au courant des modifications de configuration. mais Independent Gateway continue de répondre en fonction de la dernière configuration connue et Tableau Server continue d’accepter ces réponses. Vous devez également supprimer l’instance d’Independent Gateway de l’ordinateur sur lequel elle s’exécute.