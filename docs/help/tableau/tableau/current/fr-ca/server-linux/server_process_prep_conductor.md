---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0f5a1ff607387cc52e01a60d398e14cc6aa9447a989aaca3f0557c9bc69849e
title: Tableau Prep Conductor
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_prep_conductor.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_prep_conductor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0128c8213ede4a2ae55450520f8bf32d214ea218bb95c40a2f2c57133cbbb45
description: Understand the Tableau Prep Conductor process that runs flows.
---
[Passer au contenu principal](#main-content)

# Tableau Prep Conductor

Le processus Tableau Prep Conductor exécute les flux et traite les flux d’ingestion par Data Catalog. Il tire parti des fonctionnalités de programmation et de suivi de Tableau Server afin que vous puissiez automatiser l’exécution des flux et mettre à jour la sortie du flux. Depuis la version 2020.4, Gestion des données n’est nécessaire que pour programmer l’exécution des flux sur Tableau Server. Pour plus d’informations, consultez [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/fr-ca/prep_publishserver_overview.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processus</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Conductor</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>État</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">L’état du processus Tableau Prep Conductor est visible dans la page État. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm" class="xref">Afficher le statut des processus du serveur</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Enregistrement</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Les fichiers journaux générés par le processus Tableau Prep Conductor se trouvent dans <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>flowprocessor</code>. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/server-linux/fr-ca/logs_loc.htm" class="xref">Fichiers journaux et emplacement des fichiers journaux Tableau Server</a>.</td></tr></tbody></table>

Tableau Prep Conductor utilise les composants suivants pour exécuter des flux :

- **Gestionnaire de processus en arrière-plan :** Tableau Prep Conductor utilise le processus du gestionnaire de processus en arrière-plan pour exécuter des flux. Le gestionnaire de processus en arrière-plan est une unité d’exécution unique, donc chaque instance du processus du gestionnaire de processus en arrière-plan sur un nœud ne peut exécuter qu’un flux à la fois. En ajoutant d’autres gestionnaires de processus en arrière-plan à un nœud, vous pouvez augmenter le nombre de flux pouvant s’exécuter en parallèle sur ce nœud. Les processus du gestionnaire de processus en arrière-plan peuvent atteindre jusqu’à la moitié du nombre de cœurs physiques de ce nœud.
- **Connecteurs :** Prep Conductor utilise les connecteurs de données Tableau pris en charge pour se connecter aux données. Pour obtenir la liste des connecteurs pris en charge, reportez-vous à la rubrique [Prep Conductor pris en charge.](https://www.tableau.com/fr-ca/products/techspecs)
- **Moteurs de données :** les modifications apportées aux données ou aux étapes de transformation de votre flux ne peuvent pas être envoyées à la source de données sous-jacentes et sont donc traitées à l’aide du processus Moteur de données. Par exemple, SQL Server ne prend pas en charge les expressions régulières de manière native. Lors de la connexion à SQL Server, Tableau Prep vous permet d’écrire des calculs d’expressions régulières. Tableau Prep Conductor utilise le moteur de données pour charger temporairement les données, puis exécuter l’expression régulière.

## Recommandations relatives aux performances et à l’évolutivité

- **Isoler les flux sur un nœud distinct :** Vous pouvez exécuter Tableau Prep Conductor sur un nœud distinct pour isoler les flux de travail de flux d’autres charges de travail Tableau. Cette méthode est vivement recommandée car les flux Prep sont gourmands en processeur et en RAM.
- **Gérer les programmations de flux :** vous pouvez contrôler l’exécution des flux en créant des programmations de flux. Ces programmations vous permettent de déterminer quand les flux s’exécutent, la fréquence d’exécution, la priorité de cette programmation et s’il faut exécuter les éléments de cette programmation en série ou en parallèle.
- **Ajouter des ressources :** Lors de la mise à l’échelle de votre environnement Tableau Prep Conductor, nous vous recommandons d’évoluer jusqu’à 8 cœurs physiques par nœud en utilisant jusqu’à 4 gestionnaire de processus en arrière-plan sur chacun d’eux. Comme vous avez besoin de ressources supplémentaires, nous vous recommandons d’ajouter d’autres nœuds à votre environnement serveur.

Vous pouvez surveiller l’activité des utilisateurs et les performances des flux à l’aide des vues administratives. Pour plus d’informations, consultez [Surveiller l’état et les performances des flux](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_monitor_flow.htm).

## Topologie et configuration

Par défaut, Tableau Prep Conductor est activé automatiquement sur un nœud sur lequel le gestionnaire de processus en arrière-plan est activé. Si le rôle de nœud est défini sur l’exclusion de flux, Tableau Prep Conductor n’est pas installé sur ce nœud. Pour plus d’informations, consultez [Gestion de la charge de travail via les rôles de nœuds](https://help.tableau.com/current/server-linux/fr-ca/server_node_roles.htm).

Il est recommandé d’activer Tableau Prep Conductor sur un nœud dédié pour exécuter des flux. Pour plus d’informations, consultez les rubriques suivantes :

- Pour les nouvelles installations de Tableau Server, consultez [Étape 1 (Nouvelle installation) : Installer Tableau Server avec Tableau Prep Conductor](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_new_install.htm).
- Pour activer Tableau Prep Conductor sur une installation existante de Tableau Server, consultez [Étape 1 (Installation existante) : Tableau Prep Conductor](https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_add_to_existing_install.htm).