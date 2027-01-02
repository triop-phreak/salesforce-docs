---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5706d3fbab44fe450e1049e7f6fecd131c12a3c21aec4b0d5e8aa129191864e0
title: Résolution des problèmes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_troubleshooting.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf1dc7e66b0d9cc6b38ac7d6dd1a2ab9b5d57d3d9be8eaee0a517f78b8b2b7b3
description: Blueprint guidance on troubleshooting Tableau Server using logs and opening support cases.
---
[Passer au contenu principal](#main-content)

# Résolution des problèmes

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Pour résoudre les problèmes ([Windows](https://help.tableau.com/current/server/fr-fr/trouble.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/trouble.htm)) et réaliser une analyse plus détaillée des processus du serveur, utilisez les fichiers journaux de Tableau Server. Si vous avez besoin de créer une demande d’assistance, vous devez y joindre les fichiers journaux. L'assistance Tableau utilise ces fichiers journaux pour établir des diagnostics. Pour générer un instantané du fichier journal et l'envoyer à l'assistance Tableau, suivez les instructions correspondantes ([Windows](https://help.tableau.com/current/server/fr-fr/logs_archive.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/logs_archive.htm)).

À partir de Tableau 2019.3, [Resource Monitoring Tool](https://help.tableau.com/current/server/fr-fr/rmt-intro.htm) est proposé en tant que composant de [Tableau Advanced Management](https://help.tableau.com/current/server/fr-fr/itm_intro.htm) et donne un aperçu complet de l'état de Tableau Server, grâce à une interface utilisateur Web pour toutes les fonctionnalités. L'[agent Resource Monitoring Tool](https://help.tableau.com/current/server/fr-fr/rmt-concepts.htm#agent-service) s'exécute sur chacun des nœuds de votre cluster Tableau pour surveiller l'utilisation du matériel, les performances et les activités. Les informations recueillies sont ensuite rassemblées par le [serveur principal Resource Monitoring Tool](https://help.tableau.com/current/server/fr-fr/rmt-concepts.htm#master-service). Parmi ces informations, les [fichiers journaux Tableau](https://help.tableau.com/current/server/fr-fr/rmt-admin-tableau-logs.htm) en temps quasi-réel sont collectés. Par la suite, des messages sont envoyés au serveur principal aux fins de traitement et de reporting, ainsi que pour signaler les [vues lentes](https://help.tableau.com/current/server/fr-fr/rmt-incidents-slow-view.htm) pour des utilisateurs spécifiques et pour effectuer un suivi jusqu'au niveau des sessions.

Vous pouvez également utiliser [Logshark](https://github.com/tableau/Logshark), un utilitaire en ligne de commande open source gratuit, que vous pouvez exécuter sur les fichiers journaux de Tableau Server pour générer un ensemble de classeurs donnant des informations sur les performances du système, l'utilisation du contenu et les conditions d'erreur. Vous pouvez utiliser Logshark pour visualiser, analyser et résoudre les problèmes avec Tableau. Cas d'utilisation courants de Logshark :

- Résolution de problèmes enregistrés dans les fichiers journaux.
- Analyse de métriques système contenus dans les données des fichiers journaux.
- Validation régulière du comportement de Tableau Server en fonction des données historiques lorsque vous déployez une nouvelle version ou apportez des modifications au système.

RECOMMANDATIONS ET MEILLEURES PRATIQUES :

[Logshark](https://github.com/tableau/Logshark) utilise l'ensemble des fichiers journaux zippés Tableau que vous générez. Il peut s'agir de fichiers journaux collectés sur un jour ou sur plusieurs jours. Logshark dispose de nombreux plug-ins, correspondant à un ensemble de fichiers journaux, pour générer automatiquement des classeurs Tableau prêts à l'emploi.

Pour consulter des fichiers journaux individuels ([Windows](https://onlinehelp.tableau.com/current/server/fr-fr/logs_loc.htm) | [Linux](https://onlinehelp.tableau.com/current/server-linux/fr-fr/logs_loc.htm)), vous pouvez vous servir de [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer). Il s'agit d'un outil open source gratuit compatible avec plusieurs plates-formes, disposant d'une interface simple, qui permet d'afficher les fichiers journaux sous forme de colonnes.

![Capture d'écran TLV](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_troubleshooting.png)

## Tableau Cloud

Les administrateurs de site Tableau Cloud doivent s’abonner aux mises à jour [Salesforce Trust](https://status.salesforce.com/products/tableau) pour recevoir des notifications par e-mail, par SMS ou via des flux Atom ou RSS dès que Tableau crée un ticket, le met à jour ou le résout. En cas de problème, consultez d’abord [Salesforce Trust](https://status.salesforce.com/products/tableau) pour vérifier si un incident est en cours. Si votre problème persiste, créez une demande d'assistance.