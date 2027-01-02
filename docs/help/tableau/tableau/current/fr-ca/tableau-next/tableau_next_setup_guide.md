---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4bf0fb1a52139e341df57245607a4b3fd1a95c30876d89640acb53a9244d9930
title: Guide de configuration de Tableau Next
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_setup_guide.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9335ca76c7cf0d53360ef594da337998d023ccf1c5425277afa8c03143ba46a
description: Quickstart guide for setting up Tableau Next with no Salesforce experience.
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Guide de configuration de Tableau Next

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Cet article est un guide de démarrage rapide pour la configuration de Tableau Next, spécialement conçu pour les utilisateurs débutants dans Salesforce ou n’ayant jamais créé d’organisation Salesforce. Tableau Next est une plateforme analytique flexible et agentique, développée dans Salesforce et intégrant une couche de données unifiée, une sémantique fiable et Salesforce avec Agentforce. Avant de pouvoir utiliser Tableau Next avec votre équipe, vous devez d’abord configurer Data Cloud et l’IA dans votre organisation Salesforce, car Tableau Next utilise leur puissance pour l’analyse.

**À qui s’adresse ce guide :** ce guide suppose qu’une même personne exécutera toutes les étapes de configuration, en endossant simultanément les rôles d’administrateur Salesforce, d’architecte Data Cloud et d’administrateur Tableau Next. Mais vous pouvez également choisir d’attribuer ces rôles à différentes personnes.

**Objectif de ce guide** : l’objectif de ce guide est d’accompagner une personne désignée à travers les étapes de configuration **minimales** requises pour Tableau Next. Si une étape pose problème ou si vous avez besoin de plus d’informations, consultez les liens d’aide de chaque étape pour obtenir des détails complets et des informations conceptuelles.

**Limites de ce guide :** ce guide ne décrit pas toutes les étapes de planification et de configuration possibles lors de la mise en œuvre d’une organisation Salesforce, de Data Cloud, de Sémantique Tableau ou de l’IA dans Salesforce. Votre [stratégie de déploiement de Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_overview.htm&type=5) et de [Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&type=5) nécessite une planification pour en tirer le meilleur parti.

Après les étapes de prise en main de Tableau Next, vous pouvez ajouter d’autres fonctionnalités CRM personnalisées pour optimiser vos opérations.

## Prochaines étapes Présentation du processus complet :

1. **Activer votre organisation Salesforce**
    
    1. Activer votre organisation Salesforce
    2. Ajouter des utilisateurs
    3. Vérifier que Data Cloud et Sémantique Tableau sont mis en service
    4. Créer un architecte Data Cloud
    5. Créer un administrateur Tableau Next
2. **Configurer Data Cloud et activer Tableau Next**
    
    1. Ajouter des autorisations Data Cloud pour les utilisateurs
    2. Activer les connecteurs de données dans Data Cloud
    3. Ajouter des autorisations Tableau Next pour les utilisateurs
    4. Activer Tableau Next
3. Activer GenAI (recommandé)
    
    1. Configuration de l’IA générative Einstein
    2. Configuration de la couche de confiance Einstein
    3. Activer la collecte et le stockage des données de l’IA générative Einstein
    4. Activer Agentforce
4. Configurer Tableau Next (recommandé)

1. Configurer Agentforce pour l’analytique
2. Activer l’IA sémantique

6. Tableau Next dans Slack
    
    1. Activer les intégrations Slack
    2. Activer les résumés des connaissances sur les métriques
7. Ajouter des données à Data Cloud (bonus)
8. Ajouter des ressources à Tableau Next (bonus)

Prêt ? C’est parti.

## Autres articles de cette section