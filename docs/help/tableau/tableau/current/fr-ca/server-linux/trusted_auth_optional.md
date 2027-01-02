---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 876a7478653dca858e75a28e591a267b02e136a76f91690973f6a99823ea9425
title: "Facultatif : Configurer la mise en correspondance des adresses IP client"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/trusted_auth_optional.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b5ac2ae133be2aa625863f85d5bdef6c9c3ab565ab8f2c8ef954839afe6d579
description: Configure client IP matching for trusted authentication.
---
[Passer au contenu principal](#main-content)

# Facultatif : Configurer la mise en correspondance des adresses IP client

Par défaut, Tableau Server ne prend pas en compte l’adresse IP du navigateur Web du client lorsqu’il crée ou échange des billets. Pour modifier cela, vous devez effectuer deux opérations : spécifier une adresse IP en utilisant le paramètre `client_ip` dans la requête POST qui obtient le billet, et suivre les étapes ci-dessous pour configurer Tableau Server de manière à appliquer la mise en correspondance des adresses IP client.

1. Utilisez l’interface en ligne de commande TSM pour exécuter la commande suivante :
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Entrez ensuite la commande suivante :
    
    tsm pending-changes apply 
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).