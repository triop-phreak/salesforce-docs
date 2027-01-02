---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80a9358065582cde0f5a7802e525c3494431200738c41561f7432b4b38ee68b4
title: Mise à niveau multi-nœuds -- Exécuter l’installation sur chaque nœud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/fr-fr/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a345922f931923bad3f2b465368fe3c8fb4d2e9a1dbfd4c971db5e0a6154af52
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau multi-nœuds -- Exécuter l’installation sur chaque nœud

## Exécuter le programme d’installation

Sur chaque nœud supplémentaire, accédez au dossier où vous avez copié le programme d’installation de Tableau Server et exécutez le programme d’installation comme vous l’avez fait sur le nœud initial. Ceci installe la nouvelle version de Tableau Server sur chaque nœud aux côtés de votre version existante en cours d’utilisation.

Une fois l’installation terminée sur chaque nœud supplémentaire, la dernière page du programme d’installation vous indique que la mise à niveau n’est pas encore terminée. Veillez à ce que l’option Lancer automatiquement le script de mise à niveau ne soit _pas_ sélectionnée, et cliquez sur OK pour fermer la fenêtre d’installation. Vous exécuterez le script de mise à niveau une fois la nouvelle version installée sur tous les nœuds.

Poursuivez avec la section [Mise à niveau multi-nœuds -- Exécuter le script de mise à niveau](https://help.tableau.com/current/server/fr-fr/server-upgrade-baseline-multinode-run-script.htm).