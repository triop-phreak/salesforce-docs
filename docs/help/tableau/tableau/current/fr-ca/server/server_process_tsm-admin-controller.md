---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce7b9ac0373921e5d31f3cba815f7f1f447e8f01b959fa0ae70f7a1c205e616c
title: Contrôleur d’administration Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a48bdd4be0516bf79413610e7657698ec0bc4e4455fb2632874af5bed9e7152f
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[Passer au contenu principal](#main-content)

# Contrôleur d’administration Tableau Server

Le processus du contrôleur d’administration héberge l’API REST TSM pour la configuration et la gestion de votre déploiement Tableau Server. Il ne peut y avoir qu’une seule instance du contrôleur d’administration dans tout le groupement.

Ce processus sera automatiquement configuré sur le nœud initial du groupement durant l’installation. Aucune configuration explicite n’est requise.

Le contrôleur d’administration est également appelé _Contrôleur TSM_ et _Contrôleur d’administration TSM_.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Administration Controller est visible dans la page État et s’affiche sous la forme <span class="uicontrol">Contrôleur TSM</span>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Administration Controller se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabadmincontroller</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Que se passe-t-il en cas d’échec du processus Contrôleur d’administration?

Si le contrôleur d’administration tombe en panne, le groupement Tableau Server doit continuer à fonctionner; cependant, les commandes tsm et l’interface utilisateur Web TSM ne seront pas disponibles. Vous ne pourrez pas apporter de modifications ou de mises à jour à la configuration ou à la topologie tant que le contrôleur d’administration n’est pas de nouveau opérationnel. Comme les autres services TSM, le contrôleur d’administration est automatiquement redémarré s’il est arrêté ou en panne.

Si le contrôleur d’administration ne démarre pas sur le nœud, vous pouvez essayer de démarrer le service manuellement en exécutant la commande suivante :

`sc start tabadmincontroller_0`

## Déplacement du contrôleur d’administration

En cas de défaillance du nœud initial, vous devez déplacer le contrôleur d’administration et le service de licences vers un nœud différent afin que Tableau Server puisse continuer à fonctionner. Pour plus d’informations sur la manière de procéder, consultez [Récupérer suite à la défaillance d’un nœud initial](https://help.tableau.com/current/server/fr-ca/distrib_ha_init_node_fail.htm).

## Redémarrage du contrôleur d’administration

Redémarrez le contrôleur d’administration TSM :

`net stop tabadmincontroller_0`

`net start tabadmincontroller_0`

**Remarque :** vous devez exécuter ces commandes en tant qu’administrateur depuis une invite de commande. Selon la configuration de votre ordinateur, vous devrez peut-être les exécuter dans le dossier `C:\Windows\System32`.

**Remarque :** le redémarrage de tabadmincontroller peut demander quelques minutes. Si vous tentez d’appliquer les modifications en attente à l’étape suivante avant que le contrôleur ait entièrement redémarré, TSM ne pourra pas se connecter au contrôleur. Vous pouvez vérifier que le contrôleur est en cours d’exécution en utilisant la commande `tsm status -v`. Le contrôleur d’administration de Tableau Server devrait afficher l’état « en cours d’exécution ».