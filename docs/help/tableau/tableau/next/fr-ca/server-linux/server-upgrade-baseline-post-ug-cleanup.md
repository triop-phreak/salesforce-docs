---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1feb178921eed915f13b15227c5884dcabe939cf652e9278b2be90db59364d99
title: Nettoyage après la mise à niveau
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b828d0fef8bfa0ef94a0e1ce90f177bd9217cbd3e8c3e400592726633c15ec74
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Passer au contenu principal](#main-content)

# Nettoyage après la mise à niveau

Comme nous l’avons vu dans [Fonctionnement de la mise à niveau Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-ca/server-upgrade-how-upgrade-works.htm), le processus de mise à niveau de Tableau Server installe une nouvelle version côte à côte avec votre version existante. Maintenant que la mise à niveau est terminée et vérifiée, vous pouvez supprimer l’ancienne version de Tableau Server pour libérer de l’espace disque. Il s’agit d’une étape facultative.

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