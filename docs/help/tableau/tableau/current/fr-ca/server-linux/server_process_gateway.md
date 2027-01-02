---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 813610e48c56498c0af72cbaa223dca23a67c9310f917a0a6fdb63527ff13f6b
title: Processus de passerelle Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77fbc6e9bb393430e63b12b71cb8d12872261c5884027ccb067e2a01c6351020
description: Understand the Tableau Server Gateway process based on Apache web server.
---
[Passer au contenu principal](#main-content)

# Processus de passerelle Tableau Server

Le processus de passerelle Tableau Server est un composant de serveur Web Apache (`httpd.exe`). Son rôle consiste à gérer les demandes au serveur depuis tous les clients—Tableau Desktop, appareils mobiles, proxy, équilibreur de charge, etc.

Le serveur exécute une instance unique du processus de passerelle. Vous ne pouvez pas en exécuter plus d’un par machine. Le processus de passerelle est requis sur tout nœud exécutant une instance de VizQL Server ou Vizportal.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Passerelle</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus Gateway est visible sur la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le référentiel sont situés dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>httpd</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

## Affectation des ports

Par défaut, le processus de passerelle écoute les demandes sur le port 80 (pour les demandes HTTP) et 443 (pour les demandes SSL). Lorsque vous installez Tableau Server sur un ordinateur, une partie de la configuration du serveur s’assure que ce port est ouvert sur le pare-feu de l’ordinateur. Si l’ordinateur exécute un processus différent nécessitant le port 80 pour HTTP, vous pouvez modifier l’attribution de port pour le processus de passerelle lors de l’installation. (Vous ne pouvez pas modifier le port SSL/HTTPS.)

![Le numéro de port de passerelle par défaut est 80.](/tableau/current/fr-ca/server-linux/fr-ca/Img/config_setup_gw.png)

Si vous avez besoin de définir le port HTTP après l’installation, exécutez la commande TSM suivante où _node_ est le numéro du nœud (par exemple `node1`) et _nn_ le nouveau numéro de port :

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

Si vous exécutez Tableau Server avec un proxy inverse, vous devez configurer d’autres paramètres relatifs au port et à l’hôte sur Tableau Server. Consultez [Configuration des proxys et des équilibreurs de charge pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/proxy.htm).

## Fichiers journaux pour le processus de passerelle

Le processus de passerelle crée deux ensembles de fichiers journaux :

- Fichiers journaux d’activité. Le nom de ces fichiers journaux présente le format `access._yy_mm_dd_hh_mm_ss_.log.`.
- Fichiers journaux des erreurs. Toutes les erreurs sont consignées dans un seul fichier appelé `error.log`.

Pour plus d’informations, consultez [Instantanés de fichiers journaux (archives de fichiers journaux)](https://help.tableau.com/current/server-linux/fr-ca/logs_archive.htm).

## Processus de passerelle dans un groupement

Si votre environnement serveur est distribué sur plusieurs machines, vous pouvez exécuter un seul processus de passerelle sur chaque nœud du groupement. Le cas de figure le plus fréquent pour l’exécution d’un processus de passerelle sur plusieurs ordinateurs dans le groupement consiste à disposer d’un équilibreur de charge devant le groupement. Dans ce scénario, l’équilibreur de charge distribue les demandes vers une autre passerelle sur le groupement. Si vous avez besoin de déconnecter un nœud (par exemple pour effectuer la maintenance sur ce nœud), vous pouvez désactiver le routage de l’équilibreur de charge vers cette machine. Une fois la maintenance terminée, vous pouvez réactiver le nœud sur l’équilibreur de charge.

Un processus de passerelle doit être en cours d’exécution sur au moins un ordinateur sur le groupement. Si vous supprimez le processus de passerelle du nœud maître, vous devez vous assurer qu’un autre ordinateur sur le groupement exécute le processus de passerelle. Vous devez également vous assurer que l’ordinateur est joignable par les clients.

Une instance du processus de passerelle est requise sur tout nœud configuré pour l’un de ces processus ou services : VizQL Server, Vizportal ou Tableau Prep Flow Authoring.

Si Tableau Server est configuré pour utiliser SSL, vous devez vous assurer que le certificat de prise en charge SSL se trouve dans le même emplacement sur chaque ordinateur du groupement sur lequel le processus de passerelle s’exécute. Pour plus d’informations sur l’utilisation de SSL, consultez [Configurer SSL pour le trafic HTTP externe vers et depuis Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/ssl_config.htm).

De même si l’installation serveur utilise un logo personnalisé, le logo doit être au même emplacement sur chaque ordinateur exécutant le processus de passerelle.

Si vous avez besoin de modifier le numéro de port que le processus de passerelle écoute, comme expliqué précédemment, vous pouvez utiliser la boîte de dialogue de configuration ou exécuter la commande suivante pour chaque ordinateur de travail exécutant le processus de passerelle.

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

## Informations supplémentaires

[Configuration des proxys et des équilibreurs de charge pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/proxy.htm)

[Ajouter un équilibreur de charge](https://help.tableau.com/current/server-linux/fr-ca/distrib_lb.htm)