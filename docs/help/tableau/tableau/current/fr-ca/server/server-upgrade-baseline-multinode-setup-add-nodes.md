---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c55d14cc01f525c4ec5c388aa8ba8f28246e36bfd97facddd5963522883bac6
title: Mise à niveau multi-nœuds -- Exécuter l’installation sur chaque nœud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2da77564d7242fbf019dd46651265c101efb567345abe0c14dfa07392d26288f
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau multi-nœuds -- Exécuter l’installation sur chaque nœud

## Exécuter le programme d’installation

Sur chaque nœud supplémentaire, accédez au dossier où vous avez copié le programme d’installation de Tableau Server et exécutez le programme d’installation comme vous l’avez fait sur le nœud initial. Ceci installe la nouvelle version de Tableau Server sur chaque nœud aux côtés de votre version existante en cours d’utilisation.

Une fois l’installation terminée sur chaque nœud supplémentaire, la dernière page du programme d’installation vous indique que la mise à niveau n’est pas encore terminée. Veillez à ce que l’option Lancer automatiquement le script de mise à niveau ne soit _pas_ sélectionnée, et cliquez sur OK pour fermer la fenêtre d’installation. Vous exécuterez le script de mise à niveau une fois la nouvelle version installée sur tous les nœuds.

Poursuivez avec la section [Mise à niveau multi-nœuds -- Exécuter le script de mise à niveau](https://help.tableau.com/current/server/fr-ca/server-upgrade-baseline-multinode-run-script.htm).