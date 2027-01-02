---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4b96b4573c11d1f6469f3b6fd6097e9822dd1e06db1dc70d06f265c6d01338f
title: Mise à niveau du serveur - Désactiver les tâches planifiées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4cf6fc1c6c6859c9185c96164e225ac3f9c13ab23db7a207c70c2063436ae994
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Désactiver les tâches planifiées

**Important :** Nous vous conseillons vivement de désactiver les tâches planifiées avant d’effectuer une mise à niveau. Cette opération inclut toutes les mises à jour du contenu de données et doit être effectuée avant de créer une sauvegarde antérieure à la mise à niveau. Elle consiste à désactiver les tâches déclenchées en dehors de Tableau Server, comme celles lancées grâce aux actualisations d’extrait basées sur l’API REST ou à l’aide de tabcmd.

Exécutez la procédure suivante pour désactiver l’ensemble des actualisations d’extraits, flux et abonnements planifiés.

1. [Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/sign_in_server_admin.htm) en tant qu’administrateur Tableau Server.
2. Accédez à la page Programmations à l’échelle du serveur :
    
    - Sur une installation Tableau Server monosite (par défaut), cliquez sur Programmations dans le volet gauche.
    - Sur une installation Tableau Server contenant plus d’un site, cliquez sur Gérer tous les sites dans le menu déroulant en haut du volet gauche, puis cliquez sur Programmations.
3. Dans la page Programmations, cliquez sur Tout sélectionner.
4. Dans le menu Actions, sélectionnez Désactiver, puis cliquez sur Désactiver dans l’invite résultante.

Poursuivez avec la section : [Mise à niveau d’un seul serveur -- Exécution du programme d’installation](https://help.tableau.com/current/server-linux/fr-ca/server-upgrade-baseline-singlenode-setup.htm)ou [Mise à niveau multi-nœuds -- Exécuter le programme d’installation](https://help.tableau.com/current/server-linux/fr-ca/server-upgrade-baseline-multinode-setup.htm)