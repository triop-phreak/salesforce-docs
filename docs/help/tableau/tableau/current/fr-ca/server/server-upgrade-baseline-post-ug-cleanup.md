---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 221e0e96bf7d275d7c88af75536b71f71dbcb11d89b631405cf590be9a26ba82
title: Nettoyage après la mise à niveau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c9343b9df7e0ff77ab808b89a5fc86685e00e70b9b31f8968fc12da7997e973
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Passer au contenu principal](#main-content)

# Nettoyage après la mise à niveau

Comme nous l’avons vu dans [Fonctionnement de la mise à niveau Tableau Server](https://help.tableau.com/current/server/fr-ca/server-upgrade-how-upgrade-works.htm), le processus de mise à niveau de Tableau Server installe une nouvelle version côte à côte avec votre version existante. Maintenant que la mise à niveau est terminée et vérifiée, vous pouvez supprimer l’ancienne version de Tableau Server pour libérer de l’espace disque. Il s’agit d’une étape facultative.

## Désinstaller la version précédente

Pour désinstaller une version de Tableau Server :

1. Ouvrez le panneau de configuration, cliquez sur Désinstaller un programme, et localisez la version à désinstaller.
    
    Assurez-vous de bien sélectionner la version correcte à désinstaller :
    
    - La désinstallation de versions antérieures de Tableau Server n’a pas d’incidence sur la version en cours d’exécution et supprime simplement les fichiers inutiles de ces précédentes versions.
    - Ne désinstallez **pas** votre version actuelle en cours d’exécution. La désinstallation de la version actuelle en cours d’exécution de Tableau Server arrête le serveur et supprime les fichiers et dossiers spécifiques au serveur, mais peut laisser quelques éléments derrière. La désinstallation ne crée pas une sauvegarde de vos données de référentiel.
2. Après avoir sélectionné la version de Tableau Server, cliquez sur Désinstaller.

## Supprimer les dossiers « Tableau Server » du répertoire `\packages`

Après une mise à niveau, vous verrez plusieurs versions de Tableau Server dans le dossier \\packages. Une fois la mise à niveau terminée, vous pouvez supprimer les dossiers liés à l’ancienne version depuis laquelle vous avez effectué la mise à niveau. Vous pouvez les identifier par le code de version dans le nom du dossier, par exemple `scripts.<version_code>`. Pour plus d’informations sur les codes de version, consultez [Afficher les versions de serveur](https://help.tableau.com/current/server/fr-ca/version_server_view.htm).