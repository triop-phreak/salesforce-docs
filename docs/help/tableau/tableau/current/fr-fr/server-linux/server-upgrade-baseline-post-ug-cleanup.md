---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 525f01269825dce9181b0594d8f4bf835f99e5e9e2582c2ebbfaa8a8167b2c0d
title: Nettoyage après la mise à niveau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e574a7dbfa44a47f9125138b65dd8f47ad6fc849675b0428b504477e0e89515a
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Passer au contenu principal](#main-content)

# Nettoyage après la mise à niveau

Comme nous l’avons vu dans [Fonctionnement de la mise à niveau Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-how-upgrade-works.htm), le processus de mise à niveau de Tableau Server installe une nouvelle version côte à côte avec votre version existante. Maintenant que la mise à niveau est terminée et vérifiée, vous pouvez supprimer l’ancienne version de Tableau Server pour libérer de l’espace disque. Il s’agit d’une étape facultative.

## Désinstaller la version précédente

Utilisez cette procédure pour libérer de l’espace disque en désinstallant les packages des versions précédentes de Tableau Server après avoir mis à niveau à une version plus récente de Tableau Server.

1. Consultez le fichier environment.bash pour vérifier la version de Tableau Server actuellement utilisée. À l’invite de commande, entrez :
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. Déterminez les versions du package Tableau Server qui sont installées sur votre ordinateur.
    
    - Sur les distributions de type RHEL, y compris CentOS, exécutez la commande suivante :
        
        yum list installed tableau-server"\*"
    - Sur Ubuntu, exécutez la commande suivante :
        
        apt list --installed tableau-server"\*"
3. Supprimez le package Tableau Server à l’aide du gestionnaire de packages.
    
    - Sur les distributions de type RHEL, y compris CentOS, exécutez la commande suivante :
        
        sudo yum remove tableau-server-<version>.x86\_64
    - Sur Ubuntu, exécutez les commandes suivantes :
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```