---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16f8cc49933c14193c3d518b31dd7d2ef626b0dcad2a35a2352af65304682622
title: Mise à niveau du serveur - Désactiver les tâches planifiées
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19c79b79d0038eab41fa47e45b30af748a2fbfb7e476ac9efd9bbee695088af4
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Désactiver les tâches planifiées

**Important :** Nous vous conseillons vivement de désactiver les tâches planifiées avant d’effectuer une mise à niveau. Cette opération inclut toutes les mises à jour du contenu de données et doit être effectuée avant de créer une sauvegarde antérieure à la mise à niveau. Elle consiste à désactiver les tâches déclenchées en dehors de Tableau Server, comme celles lancées grâce aux actualisations d’extrait basées sur l’API REST ou à l’aide de tabcmd.

Exécutez la procédure suivante pour désactiver l’ensemble des actualisations d’extraits, flux et abonnements planifiés.

1. [Se connecter à la zone d’administration de Tableau Server](https://help.tableau.com/v0.0/server/fr-ca/sign_in_server_admin.htm) en tant qu’administrateur Tableau Server.
2. Accédez à la page Programmations à l’échelle du serveur :
    
    - Sur une installation Tableau Server monosite (par défaut), cliquez sur Programmations dans le volet gauche.
    - Sur une installation Tableau Server contenant plus d’un site, cliquez sur Gérer tous les sites dans le menu déroulant en haut du volet gauche, puis cliquez sur Programmations.
3. Dans la page Programmations, cliquez sur Tout sélectionner.
4. Dans le menu Actions, sélectionnez Désactiver, puis cliquez sur Désactiver dans l’invite résultante.

Poursuivez avec la section : [Mise à niveau d’un seul serveur -- Exécution du programme d’installation](https://help.tableau.com/v0.0/server/fr-ca/server-upgrade-baseline-singlenode-setup.htm)ou [Mise à niveau multi-nœuds -- Exécuter le programme d’installation](https://help.tableau.com/v0.0/server/fr-ca/server-upgrade-baseline-multinode-setup.htm)