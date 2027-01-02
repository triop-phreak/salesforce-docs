---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c506a384c77e1a82805a23ef419c7ee3861fe1f0486523ee3794047c92ad77b9
title: Désinstaller Tableau Server Independent Gateway
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb91c5688cb43294ad0809a57fa1fd823c82498f178b92dfc54363614c50aa02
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
    
    Pour désinstaller Independent Gateway d’un ordinateur Linux, exécutez le script `tableau-tsig-obliterate` dans le répertoire `/opt/tableau/tableau_tsig/packaged/scripts.<version_code>`. Cela supprimera entièrement Independent Gateway de l’ordinateur.
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

Pour désinstaller une instance d’Independent Gateway, supprimez-la du groupement de serveurs à l’aide de TSM, puis, une fois Tableau Server entièrement reconfiguré, désinstallez Independent Gateway de l’ordinateur sur lequel il a été installé. Lorsque vous utilisez TSM pour supprimer l’instance de Tableau Server, TSM n’envoie plus aucune communication à l’instance d’Independent Gateway, de sorte que Independent Gateway n’est pas au courant des modifications de configuration. mais Independent Gateway continue de répondre en fonction de la dernière configuration connue et Tableau Server continue d’accepter ces réponses. Vous devez également supprimer l’instance d’Independent Gateway de l’ordinateur sur lequel elle s’exécute.