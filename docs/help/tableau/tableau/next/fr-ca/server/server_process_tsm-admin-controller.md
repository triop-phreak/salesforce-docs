---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26f731cfa0453b7466538dadfa21736073d66636848883f99b606aae7f7087d7
title: Contrôleur d’administration Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46da9e84721f0dd065c4267064659ad7c0b06de92b0611f67a1ef228c1c09f2e
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[Passer au contenu principal](#main-content)

# Contrôleur d’administration Tableau Server

Le processus du contrôleur d’administration héberge l’API REST TSM pour la configuration et la gestion de votre déploiement Tableau Server. Il ne peut y avoir qu’une seule instance du contrôleur d’administration dans tout le groupement.

Ce processus sera automatiquement configuré sur le nœud initial du groupement durant l’installation. Aucune configuration explicite n’est requise.

Le contrôleur d’administration est également appelé _Contrôleur TSM_ et _Contrôleur d’administration TSM_.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus  Administration Controller est visible dans la page État et s’affiche sous la forme <span class="uicontrol">Contrôleur TSM</span>. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus  Administration Controller se trouvent dans <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabadmincontroller</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/v0.0/server/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Que se passe-t-il en cas d’échec du processus Contrôleur d’administration?

Si le contrôleur d’administration tombe en panne, le groupement Tableau Server doit continuer à fonctionner; cependant, les commandes tsm et l’interface utilisateur Web TSM ne seront pas disponibles. Vous ne pourrez pas apporter de modifications ou de mises à jour à la configuration ou à la topologie tant que le contrôleur d’administration n’est pas de nouveau opérationnel. Comme les autres services TSM, le contrôleur d’administration est automatiquement redémarré s’il est arrêté ou en panne.

Si le contrôleur d’administration ne démarre pas sur le nœud, vous pouvez essayer de démarrer le service manuellement en exécutant la commande suivante :

`sc start tabadmincontroller_0`

## Déplacement du contrôleur d’administration

En cas de défaillance du nœud initial, vous devez déplacer le contrôleur d’administration et le service de licences vers un nœud différent afin que Tableau Server puisse continuer à fonctionner. Pour plus d’informations sur la manière de procéder, consultez [Récupérer suite à la défaillance d’un nœud initial](https://help.tableau.com/v0.0/server/fr-ca/distrib_ha_init_node_fail.htm).

## Redémarrage du contrôleur d’administration

Redémarrez le contrôleur d’administration TSM :

`net stop tabadmincontroller_0`

`net start tabadmincontroller_0`

**Remarque :** vous devez exécuter ces commandes en tant qu’administrateur depuis une invite de commande. Selon la configuration de votre ordinateur, vous devrez peut-être les exécuter dans le dossier `C:\Windows\System32`.

**Remarque :** le redémarrage de tabadmincontroller peut demander quelques minutes. Si vous tentez d’appliquer les modifications en attente à l’étape suivante avant que le contrôleur ait entièrement redémarré, TSM ne pourra pas se connecter au contrôleur. Vous pouvez vérifier que le contrôleur est en cours d’exécution en utilisant la commande `tsm status -v`. Le contrôleur d’administration de Tableau Server devrait afficher l’état « en cours d’exécution ».