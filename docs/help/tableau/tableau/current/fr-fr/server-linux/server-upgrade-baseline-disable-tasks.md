---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e28ec251212692039caff25e8fedf32f9e626287c1e4dd23b573a0bd891d89d1
title: Mise à niveau du serveur - Désactiver les tâches planifiées
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a954463c1799ebddcbc9d1cbb9bb5a884ee6131be2e3c10c30f649b302f5bb3
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Désactiver les tâches planifiées

**Important :** nous recommandons vivement de désactiver les tâches planifiées avant d’effectuer une mise à niveau. Cela inclut toutes les mises à jour du contenu des données et doit être effectué avant de créer votre sauvegarde préalable à la mise à niveau. Vous devrez éventuellement désactiver les travaux déclenchés en dehors de Tableau Server, tels que ceux initiés via les actualisations d’extraits basées sur l’API REST ou à l’aide de tabcmd.

Exécutez la procédure suivante pour désactiver l’ensemble des actualisations d’extraits, flux et abonnements planifiés.

1. [Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/sign_in_server_admin.htm) en tant qu’administrateur Tableau Server.
2. Accédez à la page Programmations à l’échelle du serveur :
    
    - Sur une installation Tableau Server monosite (par défaut), cliquez sur Programmations dans le volet gauche.
    - Sur une installation Tableau Server contenant plus d’un site, cliquez sur Gérer tous les sites dans le menu déroulant en haut du volet gauche, puis cliquez sur Programmations.
3. Dans la page Programmations, cliquez sur Tout sélectionner.
4. Dans le menu Actions, sélectionnez Désactiver, puis cliquez sur Désactiver dans l’invite résultante.

Poursuivez avec la section : [Mise à niveau d’un seul serveur -- Exécution du programme d’installation](https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-baseline-singlenode-setup.htm)ou [Mise à niveau multi-nœuds -- Exécuter le programme d’installation](https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-baseline-multinode-setup.htm)