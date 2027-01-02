---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: feb03be7f999ab7188b31d0bfba15b40dcc140a25ac0d3e232f0a263f494fc20
title: "Étape 5 : Configurer et gérer Slack et les résumés d’insights des métriques"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c30ba9c4b87be5e3b14c76944ce70156e5b30549d51f7e080fd08d3bdb4495fb
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 5 : Configurer et gérer Slack et les résumés d’insights des métriques

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape ?** Administrateur Tableau Next, administrateur Salesforce, administrateur Slack ou propriétaire d’organisation Slack

**À propos de cette étape :** bien que facultative, la connexion de Slack et des résumés d’insights des métriques permet aux utilisateurs de partager des liens avec des aperçus des métriques Tableau Next dans Slack.

## Activation de l’intégration Slack pour Tableau Next

**Pourquoi :** pour partager des tableaux de bord et des métriques via Slack.

**Remarque :** pour connecter Slack à Salesforce, le propriétaire ou l’administrateur de l’organisation Slack doit assurer la coordination avec l’administrateur Salesforce.

Comment procéder

1. [Connecter Slack et Salesforce](https://slack.com/intl/fr-fr/help/articles/30754346665747-Connecter-Salesforce-et-Slack#connect-slack-to-salesforce).
    
    1. Dans Slack : demander une connexion Salesforce dans Slack
    2. Dans Salesforce : approuver la demande dans Salesforce
    3. Dans Slack : activer la connexion dans Slack
2. Dans Tableau Next, cliquez sur Administration, puis sur Paramètres.
3. Dans la page Général, vérifiez que Collaborer avec Slack et Tableau Next est activé.

En savoir plus : [Activation de l’intégration Slack pour Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&type=5)

## Activation des résumés des connaissances des métriques

**Pourquoi :** les résumés d’insights des métriques fournissent aux utilisateurs des informations sur les métriques Tableau Next auxquelles ils sont abonnés.

Comment procéder

1. Activation des résumés des connaissances des métriques
    
    1. Dans Tableau Next, cliquez sur Administration, puis sur Paramètres.
    2. Dans la page Général, activez Résumés d’insights des métriques.
2. Attribuez l’autorisation utilisateur Suivre les métriques Tableau Next.
    
    1. Dans Configuration, dans la zone Recherche rapide, saisissez Utilisateurs, puis sélectionnez Utilisateurs.
    2. Sélectionnez un utilisateur.
    3. Cliquez sur Modifier.
    4. Activez l’autorisation utilisateur Suivre les métriques Tableau Next.
    5. Cliquez sur Enregistrer.

En savoir plus : [Activation des résumés des connaissances des métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm&type=5)

## Mission accomplie !

Félicitations ! Vous avez connecté Tableau Next et Slack pour permettre aux utilisateurs de voir et de partager des métriques et des résumés de métriques dans le flux de travail.

_Passez à l_’[Étape 6 : Connecter, transformer et harmoniser les données dans Data Cloud](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_data_cloud.htm)

## Ressources

- [Activation des résumés des connaissances des métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm&type=5)
- [Activation de l’intégration Slack pour Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&type=5)
- [Connecter Slack et Salesforce](https://slack.com/intl/fr-fr/help/articles/30754346665747-Connecter-Salesforce-et-Slack#connect-slack-to-salesforce)