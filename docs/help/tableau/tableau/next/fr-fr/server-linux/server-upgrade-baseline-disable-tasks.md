---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e8d2d0055146bd836e0a0c211acef6a0b4af86160aaa16ef0cc5cdcc2fa25c5
title: Mise à niveau du serveur - Désactiver les tâches planifiées
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88a55741b724f2fe177afedf91ebd3300b146ccbcc267209a756c3c5bb5d0aba
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Désactiver les tâches planifiées

**Important :** nous recommandons vivement de désactiver les tâches planifiées avant d’effectuer une mise à niveau. Cela inclut toutes les mises à jour du contenu des données et doit être effectué avant de créer votre sauvegarde préalable à la mise à niveau. Vous devrez éventuellement désactiver les travaux déclenchés en dehors de Tableau Server, tels que ceux initiés via les actualisations d’extraits basées sur l’API REST ou à l’aide de tabcmd.

Exécutez la procédure suivante pour désactiver l’ensemble des actualisations d’extraits, flux et abonnements planifiés.

1. [Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-fr/sign_in_server_admin.htm) en tant qu’administrateur Tableau Server.
2. Accédez à la page Programmations à l’échelle du serveur :
    
    - Sur une installation Tableau Server monosite (par défaut), cliquez sur Programmations dans le volet gauche.
    - Sur une installation Tableau Server contenant plus d’un site, cliquez sur Gérer tous les sites dans le menu déroulant en haut du volet gauche, puis cliquez sur Programmations.
3. Dans la page Programmations, cliquez sur Tout sélectionner.
4. Dans le menu Actions, sélectionnez Désactiver, puis cliquez sur Désactiver dans l’invite résultante.

Poursuivez avec la section : [Mise à niveau d’un seul serveur -- Exécution du programme d’installation](https://help.tableau.com/v0.0/server-linux/fr-fr/server-upgrade-baseline-singlenode-setup.htm)ou [Mise à niveau multi-nœuds -- Exécuter le programme d’installation](https://help.tableau.com/v0.0/server-linux/fr-fr/server-upgrade-baseline-multinode-setup.htm)