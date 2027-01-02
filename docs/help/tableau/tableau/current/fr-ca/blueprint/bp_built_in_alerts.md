---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c68542738b8d10c55e86b1bb851808eda4465f6692820f705ff2b3d1ffe19ae0
title: Alertes intégrées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15d4ec086e7ec7997a3f635f518e02e8ff33dd5db2c8cd104f10899cebf9b529
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Passer au contenu principal](#main-content)

# Alertes intégrées

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Si les processus Tableau Server tombent en panne, l’état de l’application sera dégradé ou échouera, selon le processus qui tombe en panne. Lors de l’installation et de la configuration ([Windows](https://help.tableau.com/current/server/fr-ca/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/install_config_top.htm)), Tableau Server a été [configuré avec un serveur de messagerie SMTP](https://help.tableau.com/current/server/fr-ca/config_smtp.htm) pour notifier la liste de distribution de messagerie spécifiée des [alertes et des défaillances du système](https://help.tableau.com/current/server/fr-ca/email.htm). Avec les alertes système activées, vous serez informé par courriel des événements liés aux activations, aux pannes ou des basculements de processus et des contraintes d’espace de disque. Voir ci-dessous les paramètres recommandés.

![Une boîte de dialogue pour configurer les notifications par courriel pour les événements du serveur.](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_built_in_alerts.png)

RECOMMANDATIONS DE PRATIQUES EXEMPLAIRES :

Activez le suivi de l’état du système dans Tableau Services Manager pour recevoir des notifications sur les événements liés aux activations, aux pannes ou aux basculements de processus, à la création de rapports sur les licences et aux limitations de l’espace disponible. Utilisez un groupe de distribution par courriel d’administrateurs plutôt que l’adresse courriel d’une personne pour les avis. Si vous utilisez le [Resource Monitoring Tool](https://help.tableau.com/current/server/fr-ca/rmt-intro.htm), gardez les seuils synchronisés.

## Tableau Cloud

Les administrateurs de site Tableau Cloud doivent s’abonner aux avis de [Salesforce Trust](https://status.salesforce.com/products/tableau) pour recevoir des notifications par courriel ou par SMS lorsque Tableau crée un ticket, le met à jour ou le résout. Vous pouvez vous rendre en tout temps sur la page [Salesforce Trust](https://status.salesforce.com/products/tableau) pour connaître l’état du système.

L’administrateur de site Tableau Cloud doit configurer Tableau Cloud de façon à envoyer un courriel au propriétaire de la source de données lorsque l’exécution d’une actualisation d’extrait se termine par un échec. Le propriétaire de la source de données peut alors choisir de ne pas activer cette option individuellement dans les paramètres de son compte. Pour en savoir plus, consultez l’article [Notifier les propriétaires en cas d’échec de l’actualisation d’extrait](https://help.tableau.com/current/online/fr-ca/to_refresh_enable_emails.htm). Pour les sources de données actualisées via Tableau Bridge, les notifications varient. Pour plus d’information, consultez [Gérer les alertes courriel pour Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_alerts.htm).