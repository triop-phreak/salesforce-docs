---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77d0d443f1c0b748cd96b5cc0645d98e84316ee79cb8f79e275aa242d3a048cf
title: "Étape 4 : Activer les fonctionnalités IA de Tableau Next"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebc85af37c3c35eb84136448f9f093e3c30fea6da77ea2128e0249cced73988e
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 4 : Activer les fonctionnalités IA de Tableau Next

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape ?** Administrateur Tableau Next, administrateur Slack

**À propos de cette étape :** bien qu’elles soient facultatives, ces fonctionnalités font partie intégrante de Tableau Next.

## Configurer Agentforce for Analytics (Agentforce pour l’analytique)

**Pourquoi :** Agentforce for Analytics (Agentforce pour l’analytique) inclut de nombreuses fonctionnalités utiles. Data Pro vous aide à créer et à affiner des champs calculés dans Tableau Next. Le traitement du modèle sémantique vous aide à obtenir des suggestions de relations et à créer des relations dans la Sémantique Tableau. Concierge : les Q&R Analytique vous permettent de poser des questions pour explorer vos données dans le volet Agentforce (dans une page de détails de métrique ou dans une vue de tableau de bord). Pour une présentation plus détaillée d’Agentforce for Analytics et de sa configuration, consultez [Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm&type=5) dans l’aide de Tableau Next.

Cette étape comporte quatre parties.

Comment procéder

### Activer Agentforce for Analytics (Agentforce pour l’analytique)

1. Dans Configuration, dans la zone Recherche rapide, saisissez `Tableau Next` et sélectionnez Fonctionnalités Tableau Next.
2. Activez Agentforce pour Analytics.
3. Activez les fonctionnalités de l’agent :
    
    1. Concierge : Q&R Analytique : comprend le sous-agent Analyse de données
    2. Data Pro - Création de modèle sémantique : inclut le sous-agent Data Pro - Préparation et modélisation
    3. Inspecteur : Alertes proactives : inclut le sous-agent Gestion des alertes de données

### Créer un agent avec le modèle d’analytique et de visualisation

L’administrateur Tableau Next ne doit créer cet agent qu’une seule fois.

1. Ajoutez l’ensemble d’autorisations à l’utilisateur Administrateur Tableau Next.
    
    1. Dans Configuration, dans la zone Recherche rapide, saisissez et sélectionnez Utilisateurs.
    2. Sélectionnez un utilisateur et cliquez sur Attributions d’ensembles d’autorisations.
    3. Cliquez sur Modifier les attributions.
    4. Sélectionnez un ensemble d’autorisations Tableau Next pour cet utilisateur. Pour plus d’informations sur les ensembles d’autorisations Tableau Next, consultez [Attribuer des ensembles d’autorisations Data 360 et Tableau Next aux utilisateurs](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_configure_data_cloud.htm#Assign).
    5. Sélectionnez l’ensemble d’autorisations Architecte Data Cloud et cliquez sur Ajouter.
    6. Sélectionnez l’ensemble d’autorisations Administrateur Tableau Next et cliquez sur Ajouter.
    7. Enregistrez votre travail.
2. Créez un agent d’analytique et de visualisation et ajoutez des sous-agents d’analyse des données et de traitement du modèle sémantique.
    
    1. Dans Configuration, dans la zone Recherche rapide, tapez Agent, puis sélectionnez Agents Agentforce.
    2. Cliquez sur Nouvel agent.
    3. Sélectionnez Créer à partir d’un modèle, sélectionnez le modèle Analytiques et visualisation, puis cliquez sur Suivant.
    4. Passez en revue les sous-agents et les actions de l’agent fournis avec votre modèle.
    5. Ajouter des sous-agents :
        
        1. Analyse de données : inclut l’action Analyser les données
        2. Data Pro - Préparation et modélisation : inclut les actions Créer un champ calculé et Créer un modèle de données sémantique
        3. Gestion des alertes basées sur les données : inclut l’action Créer une alerte basée sur les données
        
        Les sous-agents que vous avez ajoutées sont attribués à votre agent et visibles dans le volet Sous-agents dans le Générateur Agentforce.
    6. Cliquez sur Suivant.
    7. Définissez les paramètres de votre agent, tels que les [messages système](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&type=5) et [les paramètres linguistiques](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&type=5). Ces paramètres déterminent la manière dont les agents se comportent et se présentent dans les conversations.
    8. Sélectionnez une source de données pour ancrer les réponses de votre agent avec l’action Répondre aux questions avec des connaissances, puis cliquez sur Créer. Voir [Attribution d’une bibliothèque de données à votre agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm&type=5) pour plus d’informations.
    9. Testez votre agent dans le Générateur Agentforce pour vérifier qu’il fonctionne comme prévu et qu’il [répond à vos normes de sécurité](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm&type=5).
    10. Lorsque vous êtes prêt, [activez votre agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5).
3. Créez un nouvel ensemble d’autorisations ou un nouveau profil pour l’accès de l’Agent.
    
    Vous pouvez créer des ensembles d’autorisations ou des profils pour contrôler les utilisateurs autorisés à accéder à votre nouvel agent d’analytique et de visualisation. Si vous disposez déjà d’un ensemble d’autorisations qui fonctionnera pour l’agent d’analytique et de visualisation, vous n’avez pas besoin d’en créer un nouveau.
    
    Pour créer un nouveau ensemble d’autorisations :
    
    1. Dans Configuration, dans la zone Recherche rapide, saisissez puis sélectionnez Ensembles d'autorisations.
    2. Cliquez sur Nouvel.
    3. Entrez les informations de votre ensemble d’autorisations.
    4. Ajoutez les autorisations et les paramètres requis à l’ensemble d’autorisations. Pour plus d’informations, consultez [Création d’ensembles d’autorisations](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5) et [Configuration des autorisations et de l’accès dans les ensembles d’autorisations](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm&type=5) de l’aide de Salesforce.
4. Donnez accès à l’agent.
    
    1. Dans Configuration, dans la zone Recherche rapide, tapez `Agents`, puis sélectionnez Agents Agentforce.
    2. Dans la page de configuration des Agents Agentforce, cliquez sur le nom de votre agent pour ouvrir sa page Détails.
    3. Dans la page Détails de l’agent, sélectionnez l’onglet Accès de l’agent.
    4. L’onglet Accès à l’agent n’apparaît que pour les agents Employés Agentforce.
    5. Dans Ensembles d’autorisations avec accès de l’Agent, cliquez sur Ajouter.
    6. Recherchez l’ensemble d’autorisations que vous avez créé à l’étape précédente.
    7. Cliquez sur Ajouter.

L’agent est affecté aux ensembles d’autorisations sélectionnés. Vous pouvez maintenant afficher l’accès mis à jour dans l’onglet Accès de l’Agent.

Pour plus d’informations, consultez [Gestion de l’accès des agents employés](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5). Pour obtenir la liste complète des fonctionnalités agentiques, y compris les fonctionnalités facultatives de couche sémantique, consultez la section Activer Agentforce pour Analytics dans [Configurer Agentforce pour Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&type=5).

Une fois ces étapes terminées, les utilisateurs peuvent sélectionner l’agent et choisir le nouvel agent parmi Agentforce dans Tableau Next.

![Le menu déroulant Einstein Copilot est ouvert et les paramètres Analytique et Visualisation sont mis en surbrillance dans le menu Sélectionner un agent.](/tableau/current/fr-fr/tableau-next/fr-fr/Img/tabnext_select_agent.png)

En savoir plus : [Configuration d’Agentforce pour Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&type=5)

## Activer l’IA sémantique

Pourquoi : requis pour la modélisation assistée par l’IA dans Sémantique Tableau, qui inclut Créer une action de champ calculé avec Agentforce.

Comment procéder

1. Dans Tableau Next, cliquez sur Administration, puis sur Paramètres.
2. Dans la page Général, effectuez l’une des opérations suivantes :
    
    - IA sémantique intégrée : accélère et rationalise la création et la maintenance de modèles sémantiques.
    - Optimisation IA du modèle sémantique (bêta) : permet des contrôles automatisés sur les modèles de données sémantiques pour détecter les opportunités d’optimisation. Cet outil met en évidence les problèmes avec des résolutions guidées afin d’améliorer la qualité et la fiabilité des modèles pour les agents et l’analytique basés sur l’IA.
    - Générateur de description sémantique (bêta) : rédige des descriptions pour vos entités de modèle sémantique avec l’IA. Des descriptions précises améliorent la précision des réponses des agents. Assurez-vous de vérifier et de modifier les suggestions avant de les enregistrer.
    - Calibrage des Q&R (bêta) : vous pouvez accéder à cet outil dans le menu Tableau Next pour tester les questions dans Concierge, puis vérifier et calibrer les résultats.

## Mission accomplie !

Félicitations ! Vous avez configuré Tableau Next avec de puissantes fonctionnalités d’Agent pour l’analyse dans votre flux de travail.

_Passez à l’_[Étape 5 : Configurer et gérer Slack et les résumés d’insights des métriques](https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_slack_insights.htm)

## Ressources

- [Configuration d’Agentforce pour Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&type=5)
- [Création d’un agent à partir d’un modèle Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5)
- [Création d’un champ calculé avec Einstein](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm&type=5)
- [Suggestions de relations](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm&type=5)
- Concierge : Q&R d’analytique dans Tableau Next [Limites](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm&type=5) et [Meilleures pratiques](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm&type=5)
- [Gestion de l’accès des agents employés](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5)