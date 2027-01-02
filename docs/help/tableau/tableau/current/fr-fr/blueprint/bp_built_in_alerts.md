---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4eb84c8d0f4b796bc7168f2a138c15511cd9e1375774c2bf34ab0b380fc56c1
title: Alertes intégrées
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85b05925677c5dc627ed86a4a43d1088bbf73dea02d40c5ffacb093a87e4c4c6
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Passer au contenu principal](#main-content)

# Alertes intégrées

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Si des processus de Tableau Server tombent en panne, l'application verra son état se dégrader, allant jusqu'à tomber en panne elle-même, selon les processus touchés. Au cours de l'installation et de la configuration ([Windows](https://help.tableau.com/current/server/fr-fr/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/install_config_top.htm)), Tableau Server [est configuré avec un serveur de messagerie SMTP](https://help.tableau.com/current/server/fr-fr/config_smtp.htm) pour envoyer des [alertes système et des avertissements en cas de panne](https://help.tableau.com/current/server/fr-fr/email.htm) à la liste de messagerie spécifiée. Si les alertes système sont activées, vous recevrez des e-mails de notification sur les évènements liés aux activations, pannes ou basculements de processus, ainsi qu'aux limitations d'espace disponible. Voici les paramètres recommandés.

![Une boîte de dialogue pour configurer les notifications par e-mail pour les événements du serveur.](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_built_in_alerts.png)

RECOMMANDATIONS ET MEILLEURES PRATIQUES :

Activez le suivi de l'état du système dans Tableau Services Manager pour recevoir des notifications sur les évènements liés aux activations, aux pannes ou basculements de processus, au reporting sur les licences et aux limitations de l'espace disponible. Pour l'envoi des notifications par e-mail, privilégiez un groupe d'administrateurs plutôt que l'adresse e-mail d'un utilisateur individuel. Si vous utilisez [Resource Monitoring Tool](https://help.tableau.com/current/server/fr-fr/rmt-intro.htm), conservez la synchronisation des seuils.

## Tableau Cloud

Les administrateurs de site Tableau Cloud doivent s’abonner aux mises à jour [Salesforce Trust](https://status.salesforce.com/products/tableau) pour recevoir des notifications par e-mail, par SMS dès que Tableau crée un ticket, le met à jour ou le résout. Vous pouvez vous rendre à tout moment sur la page [Salesforce Trust](https://status.salesforce.com/products/tableau) pour consulter l’état du système.

L'administrateur de site Tableau Cloud doit configurer Tableau Cloud de façon à envoyer un e-mail au propriétaire de la source de données lorsque l'exécution d'une actualisation d'extrait se termine par un échec. Si le propriétaire ne souhaite pas recevoir ces e-mails pour une source de données précise, il peut modifier les réglages de son compte. Pour en savoir plus, consultez la rubrique [Notifier les propriétaires en cas d'échec de l'actualisation d'extrait](https://help.tableau.com/current/online/fr-fr/to_refresh_enable_emails.htm). Lorsqu'une source de données est actualisée via Tableau Bridge, les notifications envoyées varient. Pour plus d’informations, consultez [Gérer les alertes e-mail pour Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_alerts.htm).