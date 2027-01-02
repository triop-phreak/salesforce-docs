---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 313e637b0e4f398f8e4f916f7b3dbc6602f5d6ea7bfda60aeac11db31f70f7e3
title: Mise à niveau multi-nœuds -- Exécuter le programme d’installation
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b028bcdd81b8861caa6e99ecc99fb13704f54e1847c7581c1795773e180492b
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau multi-nœuds -- Exécuter le programme d’installation

## Exécuter le programme d’installation

1. Connectez-vous au nœud initial avec un compte appartenant au groupe d’administrateurs locaux.
    
    **Remarque :** si Tableau Server utilise Active Directory/LDAP pour l’authentification, vous devez utiliser un compte de domaine lors de la connexion. L’utilisation d’un compte d’administrateur local entraînera des erreurs lors de l’exécution du script de mise à niveau.
2. Accédez au dossier où vous avez copié le programme d’installation de Tableau Server et exécutez-le. Ceci installe la nouvelle version de Tableau Server aux côtés de votre version existante en cours d’utilisation.
3. Le programme d’installation vérifie les ressources du système pour confirmer que l’ordinateur est conforme aux exigences et recommandations minimales.
4. Le programme d’installation détermine l’emplacement de votre version existante et installe la nouvelle version côte-à-côte dans le même emplacement. Vous ne pouvez pas modifier le répertoire d’installation.
5. Une fois l’installation terminée sur le nœud initial, la dernière page du programme d’installation vous indique que la mise à niveau n’est pas encore terminée. Vous devez exécuter un script de mise à niveau pour terminer la mise à niveau. Laissez la fenêtre d’installation ouverte sur le nœud initial et poursuivez l’installation sur tous les autres nœuds du cluster.
    
    **Important :** vous _devez_ installer la nouvelle version sur chaque nœud avant d’exécuter le script de mise à niveau. _N’exécutez pas le script de mise à niveau_ avant d’avoir installé la nouvelle version sur tous les nœuds de votre cluster.

Poursuivez avec [Mise à niveau multi-nœuds -- Exécuter l’installation sur chaque nœud](https://help.tableau.com/v0.0/server/fr-fr/server-upgrade-baseline-multinode-setup-add-nodes.htm).