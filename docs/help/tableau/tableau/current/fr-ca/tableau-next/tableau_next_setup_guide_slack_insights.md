---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 351e6274be1a0fe05589c483699651048cfced5121d16a0ad2c0ee22ac0bc614
title: "Étape 5 : Configurer et gérer Slack et les résumés des connaissances sur les métriques"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b921c360ec08e00a15932b93af1ba99db1771480819b49bbbeb8cf5f1db65673
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 5 : Configurer et gérer Slack et les résumés des connaissances sur les métriques

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape?** Administrateur Tableau Next, administrateur Salesforce, administrateur Slack ou propriétaire d’organisation Slack

**À propos de cette étape :** Si cela n’est pas obligatoire, la connexion à Slack et aux résumés des connaissances sur les métriques permet aux utilisateurs de partager des liens contenant les aperçus des métriques Tableau Next dans Slack.

## Activer les intégrations Slack pour Tableau Next

**Pourquoi?** Pour partager des tableaux de bord et des métriques via Slack.

**Remarque :** Pour connecter Slack à Salesforce, le propriétaire ou l’administrateur de l’organisation Slack doit collaborer avec l’administrateur Salesforce.

Comment s’y prendre

1. [Connexion de Slack à Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce).
    
    1. Dans Slack : demander une connexion Salesforce dans Slack
    2. Dans Salesforce : approuver la demande dans Salesforce
    3. Dans Slack : activer la connexion dans Slack
2. Dans Tableau Next, cliquez sur Administration, puis cliquez sur Paramètres.
3. Sur la page Général, vérifiez que Collaborer avec Slack et Tableau Next est activé.

En savoir plus : [Activer l’intégration Slack pour Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## Activer les résumés des connaissances sur les métriques

**Pourquoi?** Les résumés des connaissances sur les métriques donnent aux utilisateurs des connaissances sur les métriques Tableau Next qu’ils suivent.

Comment s’y prendre

1. Activer les résumés des connaissances sur les métriques
    
    1. Dans Tableau Next, cliquez sur Administration, puis cliquez sur Paramètres.
    2. Sur la page Général, activez Résumés des connaissances sur les métriques.
2. Attribuez l’autorisation utilisateur Suivre les métriques Tableau Next.
    
    1. Dans « Configuration », dans la zone Recherche rapide, entrez Utilisateurs, puis sélectionnez Utilisateurs.
    2. Sélectionnez un utilisateur.
    3. Cliquez sur Modifier.
    4. Activez l’autorisation utilisateur Suivre les métriques Tableau Next.
    5. Cliquez sur Enregistrer.

En savoir plus : [Activer les résumés des connaissances sur les métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## Vous avez terminé!

Félicitations! Vous avez connecté Tableau Next et Slack pour permettre aux utilisateurs de voir et de partager des métriques et des résumés de métriques dans le flux de travail.

_Passez à l’_[Étape 6 : Connecter, transformer et harmoniser les données dans Data Cloud](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_data_cloud.htm)

## Ressources

- [Activer les résumés des connaissances sur les métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Activer les intégrations Slack pour Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [Connexion de Slack à Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)