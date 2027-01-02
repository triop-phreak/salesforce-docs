---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f513c7eaaec859de6f0002ca1b08383a48d39af1f2d56dc665c123e9f9993f8
title: "Étape 4 : Activer les fonctionnalités d’IA dans Tableau Next"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a7a4c507460419cdb2f292329a265f43b9b4559476d3dae78e525d66b4dc972
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 4 : Activer les fonctionnalités d’IA dans Tableau Next

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape?** Administrateur Tableau Next, administrateur Slack

**À propos de cette étape :** Bien qu’elles soient facultatives, ces fonctionnalités font partie intégrante de Tableau Next.

## Configurer Agentforce pour Analytics

**Pourquoi?** Agentforce pour Analytics inclut plusieurs fonctionnalités utiles. Data Pro vous aide à créer et à affiner des champs calculés dans Tableau Next. « Organisation du modèle sémantique » vous aide à obtenir des suggestions de relations et à créer des relations dans Sémantique Tableau. Concierge : « Questions et réponses sur l’analytique » vous permet de poser des questions pour explorer vos données dans le panneau Agentforce (dans une page de détails de métrique ou dans une vue de tableau de bord). Pour une présentation plus détaillée d’Agentforce for Analytics et de sa configuration, consultez [Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm) dans l’aide de Tableau Next.

Cette étape comporte quatre parties.

Comment s’y prendre

### Activer Agentforce pour Analytics

1. Dans « Configuration », dans la zone Recherche rapide, entrez `Tableau Next` et sélectionnez Tableau Next Fonctionnalités.
2. Activez Agentforce pour Analytics.
3. Activez les fonctionnalités de l’agent :
    
    1. Concierge : Questions et réponses sur l’analytique : inclut le sous-agent Analyse de données
    2. Data Pro - Création de modèle sémantique : inclut le sous-agent Data Pro - Préparation et modélisation
    3. Inspector : Alertes proactives : inclut le sous-agent Gestion des alertes de données

### Créer un agent avec le modèle d’analyse et de visualisation

L’administrateur Tableau Next ne doit créer cet agent qu’une seule fois.

1. Ajoutez l’ensemble d’autorisations à l’utilisateur administrateur Tableau Next.
    
    1. Dans « Configuration », dans la zone Recherche rapide, entrez et sélectionnez Utilisateurs.
    2. Sélectionnez un utilisateur et cliquez sur Attributions d’ensembles d’autorisations.
    3. Cliquez sur Modifier des attributions.
    4. Sélectionnez un ensemble d’autorisations Tableau Next pour cet utilisateur. Pour plus d’informations sur les ensembles d’autorisations Tableau Next, consultez [Attribuer des ensembles d’autorisations Data 360 et Tableau Next aux utilisateurs](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_configure_data_cloud.htm#Assign).
    5. Sélectionnez l’ensemble d’autorisations Architecte Data Cloud et cliquez sur Ajouter.
    6. Sélectionnez l’ensemble d’autorisations AdministrateurTableau Next et cliquez sur Ajouter.
    7. Enregistrez votre travail.
2. Créez un agent d’analyse et de visualisation et ajoutez les sous-agents Analyse de données et Organisation du modèle sémantique.
    
    1. Dans « Configuration », dans la zone Recherche rapide, entrez Agent, puis sélectionnez Agents Agentforce.
    2. Cliquez sur Nouvel agent.
    3. Sélectionnez Créer à partir d’un modèle, sélectionnez le modèle Analytiques et visualisation, puis cliquez sur Suivant.
    4. Vérifiez les sous-agents et les actions de l’agent fournis avec votre modèle.
    5. Ajouter des sous-agents :
        
        1. Analyse des données : comprend l’action Analyser les données
        2. Data Pro - Préparation et modélisation : comprend les actions Créer un champ calculé et Créer un modèle de données sémantique
        3. Gestion des alertes de données : comprend l’action Créer des alertes de données
        
        Les sous-agents que vous avez ajoutés sont attribués à votre agent et sont visibles dans le volet Sous-agents du Générateur Agentforce.
    6. Cliquez sur Suivant.
    7. Définissez les paramètres de votre agent, tels que les [messages système](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm) et les [paramètres de langue](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm). Ces paramètres définissent le comportement et la présentation des agents lors des conversations.
    8. Sélectionnez une source de données pour étayer les réponses de votre agent avec l’action Répondre aux questions à l’aide des connaissances, puis cliquez sur Créer. Consultez [Attribuer une bibliothèque de données à votre agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm) pour plus d’informations.
    9. Testez votre agent dans Agentforce Builder pour s’assurer qu’il fonctionne comme prévu et qu’il [respecte vos normes de sécurité](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm).
    10. Lorsque vous êtes prêt, [activez votre agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm).
3. Créez un nouvel ensemble d’autorisations ou un nouveau profil pour faciliter l’accès à l’Agent.
    
    Vous pouvez créer des ensembles d’autorisations ou des profils pour contrôler les utilisateurs pouvant accéder à votre nouvel agent d’analyse et de visualisation. Si vous avez déjà un ensemble d’autorisations compatible avec l’agent d’analyse et de visualisation, vous n’avez pas besoin d’en créer un nouveau.
    
    Pour créer un nouvel ensemble d’autorisations :
    
    1. Dans « Configuration », dans la zone Recherche rapide, entrez et sélectionnez Ensembles d’autorisations.
    2. Cliquez sur Nouveau.
    3. Entrez les informations de votre ensemble d’autorisations.
    4. Ajoutez les autorisations et les paramètres requis à l’ensemble d’autorisations. Pour plus d’informations, consultez [Créer des ensembles d’autorisations](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm) et [Configurer les autorisations et l’accès dans les ensembles d’autorisations](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm) dans l’aide de Salesforce.
4. Donnez accès à l’agent.
    
    1. Dans « Configuration », dans la zone Recherche rapide, entrez `Agents`, puis sélectionnez Agents Agentforce.
    2. Dans la page Configuration des agents Agentforce, cliquez sur le nom de votre agent pour ouvrir sa page Détails.
    3. Dans la page Détails de l’agent, sélectionnez l’onglet Accès à l’agent.
    4. L’onglet Accès à l’agent n’apparaît que pour les agents employés Agentforce.
    5. Dans Ensembles d’autorisations avec accès à l’Agent, cliquez sur Ajouter.
    6. Recherchez l’ensemble d’autorisation que vous avez créée à l’étape précédente.
    7. Cliquez sur Ajouter.

L’agent se voit attribuer les ensembles d’autorisations sélectionnés. Vous pouvez maintenant afficher l’accès à jour dans l’onglet Accès à l’Agent.

Pour plus d’informations, consultez [Gérer l’accès aux agents employés](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm). Pour obtenir la liste complète des fonctionnalités agentiques, y compris les fonctionnalités facultatives de couche sémantique, consultez la section Activer Agentforce pour Analytics dans [Configurer Agentforce pour Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm).

Une fois ces étapes terminées, les utilisateurs peuvent Sélectionner un agent et choisir le nouvel agent depuis Agentforce dans Tableau Next.

![Le menu déroulant Einstein Copilot est ouvert et « Analyses et visualisation » sont en surbrillance dans le menu Sélectionner un agent.](/tableau/current/fr-ca/tableau-next/fr-ca/Img/tabnext_select_agent.png)

En savoir plus : [Configurer Agentforce pour Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)

## Activer l’IA sémantique

Pourquoi? Requis pour la modélisation assistée par IA dans Sémantique Tableau, qui inclut l’action Créer une champ calculé avec Agentforce.

Comment s’y prendre

1. Dans Tableau Next, cliquez sur Administration, puis cliquez sur Paramètres.
2. Sur la page Général, effectuez l’une des opérations suivantes :
    
    - IA sémantique intégrée : elle accélère et simplifie la création et la maintenance de modèles sémantiques.
    - Optimisation par IA des modèles sémantiques (bêta) : permet des contrôles automatisés sur les modèles de données sémantiques pour détecter les possibilités d’optimisation. Cet outil met en évidence les problèmes en proposant des résolutions guidées, afin d’améliorer la qualité et la fiabilité des modèles pour les agents et les analyses optimisés par l’IA.
    - Générateur de descriptions sémantiques (bêta) : génère des descriptions pour vos entités de modèle sémantique à l’aide de l’IA. La précision des descriptions contribue à améliorer celle des réponses des agents. Assurez-vous de vérifier et de modifier les suggestions avant de les enregistrer.
    - Étalonnage des Q et R (bêta) : Vous pouvez accéder à cet outil dans le menu Tableau Next pour tester des questions dans Concierge, puis vérifier et calibrer les résultats.

## Vous avez terminé!

Félicitations! Vous avez configuré Tableau Next avec de puissantes fonctionnalités agentiques pour optimiser l’analyse dans votre flux de travail.

_Passez à_ [Étape 5 : Configurer et gérer Slack et les résumés des connaissances sur les métriques](https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_slack_insights.htm)

## Ressources

- [Configurer Agentforce pour Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [Créer un agent à partir d’un modèle d’agent employé Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [Créer un champ calculé avec Einstein](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [Suggestions de relations](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- Concierge : Questions et réponses sur l’analytique dans Tableau Next[Limites](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm) et [meilleures pratiques](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm)
- [Gérer l’accès aux agents employés](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)