---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9826f05fe84157188aa584e7a47c4175920fd52992dbc937d2a60aed5d9031e9
title: Résolution des problèmes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_troubleshooting.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2db5487dbb728b5018b132bc37c1b941955273979bd5587680da7e22732f025e
description: Blueprint guidance on troubleshooting Tableau Server using logs and opening support cases.
---
[Passer au contenu principal](#main-content)

# Résolution des problèmes

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Pour résoudre les problèmes ([Windows](https://help.tableau.com/current/server/fr-ca/trouble.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/trouble.htm)) et réaliser une analyse plus détaillée des processus du serveur, utilisez les journaux de Tableau Server. Si vous devez créer une demande d’assistance, vous devez y joindre les fichiers journaux. L’assistance Tableau utilise ces fichiers pour établir des diagnostics. Pour générer un instantané du fichier journal et l’envoyer à l’assistance Tableau, suivez les instructions correspondantes ([Windows](https://help.tableau.com/current/server/fr-ca/logs_archive.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/logs_archive.htm)).

Depuis Tableau 2019.3, l’outil [Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-intro.htm) est offert en tant que composant du module [Tableau Advanced Management](https://help.tableau.com/current/server/fr-ca/itm_intro.htm) et donne un aperçu complet de l’état de Tableau Server, grâce à une interface utilisateur Web pour toutes les fonctionnalités. L’[agent Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-concepts.htm#agent-service) s’exécute sur chacun des nœuds de votre groupement Tableau pour surveiller l’utilisation du matériel, les performances et les activités. Les données recueillies sont ensuite rassemblées par le [serveur principal Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-concepts.htm#master-service). Elles comprennent les [fichiers journaux Tableau](https://help.tableau.com/current/server/fr-ca/rmt-admin-tableau-logs.htm) en temps quasi réel, les messages envoyés au serveur principal pour le traitement et la création de rapports, pour la journalisation des [vues lentes](https://help.tableau.com/current/server/fr-ca/rmt-incidents-slow-view.htm) pour des utilisateurs et pour effectuer des suivis jusqu’au niveau des sessions.

Vous pouvez également utiliser [Logshark](https://github.com/tableau/Logshark), un utilitaire de ligne de commande en source libre, que vous pouvez exécuter sur les journaux de Tableau Server pour générer un ensemble de classeurs donnant des renseignements utiles sur les performances du système, l’utilisation du contenu et les conditions d’erreur. Vous devriez utiliser Logshark pour visualiser, analyser et résoudre les problèmes avec Tableau. Voici quelques cas d’utilisation courants de Logshark :

- Résolution de problèmes enregistrés dans les journaux.
- Analyses d’indicateurs système obtenus des données des journaux.
- Validation régulière du comportement de Tableau Server par rapport aux données historiques lorsque vous déployez une nouvelle version ou apportez des modifications au système.

RECOMMANDATIONS DE PRATIQUES EXEMPLAIRES :

[Logshark](https://github.com/tableau/Logshark) utilise l’ensemble des fichiers journaux zip de Tableau que vous générez. Il peut s’agir d’un ou de plusieurs jours d’enregistrement. Il existe de nombreux plugiciels pour Logshark, certains qui correspondent à un ensemble de fichiers journaux, pour générer automatiquement des classeurs Tableau prêts à l’emploi.

Pour consulter des fichiers journaux individuels ([Windows](https://onlinehelp.tableau.com/current/server/fr-ca/logs_loc.htm) | [Linux](https://onlinehelp.tableau.com/current/server-linux/fr-ca/logs_loc.htm)), vous pouvez vous servir de [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer), un outil en source libre gratuit, compatible avec plusieurs plateformes, disposant d’une interface simple, qui permet d’afficher les fichiers journaux sous forme de colonnes.

![Capture d’écran TLV](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_troubleshooting.png)

## Tableau Cloud

Les administrateurs de site Tableau Cloud doivent s’abonner aux avis de [Salesforce Trust](https://status.salesforce.com/products/tableau) pour recevoir des notifications par courriel, par SMS, par des flux Atom ou RSS lorsque Tableau crée un ticket, le met à jour ou le résout. En cas de problème, consultez d’abord [Salesforce Trust](https://status.salesforce.com/products/tableau) pour vérifier s’il y a un incident actif. Si votre problème persiste, créez une demande d’assistance.