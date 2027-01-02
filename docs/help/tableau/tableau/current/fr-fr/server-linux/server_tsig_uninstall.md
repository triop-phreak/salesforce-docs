---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42b8fc814ed6efec0531aace5249990e5c188e1a056508b5acc0ce90062bc912
title: Désinstaller Tableau Server Independent Gateway
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5eff9f1dc770d74b80c0ef5dd8c96119887a51e4589a2b22043dcc7d4b93b884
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
    
    Pour désinstaller Independent Gateway d’un ordinateur Linux, exécutez le scénario `tableau-tsig-obliterate` dans le répertoire `/opt/tableau/tableau_tsig/packaged/scripts.<version_code>`. Cela supprimera entièrement Independent Gateway de l’ordinateur.
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

Pour désinstaller une instance Independent Gateway, supprimez-la du cluster de serveurs à l’aide de TSM, puis, après que Tableau Server est entièrement reconfiguré, désinstallez Independent Gateway de l’ordinateur sur lequel il a été installé. Lorsque vous utilisez TSM pour supprimer l’instance de Tableau Server, TSM n’envoie plus aucune communication à l’instance Independent Gateway si bien qu’elle n’est pas au courant des modifications de configuration. Par contre, Independent Gateway continue de répondre en fonction de la dernière configuration connue et Tableau Server continue d’accepter ces réponses. Vous devez également supprimer l’instance Independent Gateway de l’ordinateur sur lequel elle s’exécute.