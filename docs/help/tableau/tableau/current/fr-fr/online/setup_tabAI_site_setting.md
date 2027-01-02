---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 537e385febe3f3e429b612ed0f773c15c6995d16eb86be4660bc00b4831c1859
title: Activer IA dans Tableau pour votre site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04e7b3bdfc89a318c2b171394a8f8cda8f32fdb818abc2880cfeb0705a405e43
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Activer l’IA dans votre site Tableau Cloud

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

La fonctionnalité IA dans Tableau intègre les capacités fiables de l’IA générative dans l’ensemble de la plate-forme Tableau.IA dans Tableau peut faire différentes choses pour améliorer votre analyse des données : suggérer des étapes pour vous aider à nettoyer vos données dans les flux Tableau Prep, créer des calculs pour les flux Tableau Prep ou, lors de la création d’une visualisation, recommander des questions pertinentes pour explorer vos données, résumer les métriques essentielles, créer des visualisations convaincantes directement à partir de vos ensembles de données, et vous aider à explorer et à recueillir des insights dans les tableaux de bord.

IA dans Tableau est optimisé par l’IA générative et hérite de la [Couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust_layer.htm) et des contrôles de sécurité.Pour en savoir plus sur la fonctionnalité IA dans Tableau, voir [IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/about_tableau_gai.htm).Pour des informations générales sur l’IA générative Einstein, consultez [À propos de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) dans l’aide de Salesforce.

Cette rubrique décrit les procédures applicables à quatre scénarios différents et vous guide à travers les étapes nécessaires à la configuration de l’IA pour une utilisation dans Tableau Cloud dans chacun de ces scénarios.Les étapes à suivre dépendent de votre objectif :

- **Essayer l’IA gratuitement** : si vous êtes un client Tableau Cloud existant, mais que vous n’avez pas Tableau+, vous pouvez démarrer une version d’évaluation de 60 jours de certaines fonctionnalités de Tableau Agent.Pour plus d’informations, consultez [Essayer Tableau Agent sur un site existant](#Try-AI-Discover).
- **Clients de la version d’évaluation :** si vous essayez la fonctionnalité IA dans Tableau avec une version d’évaluation, consultez les instructions plus loin dans cette rubrique : [Activer IA dans Tableau avec une version d’évaluation sur un nouveau site Tableau Cloud](#GenAI_trial).
- **Clients Tableau Pulse :** les administrateurs de Tableau Cloud peuvent activer les résumés d'insights et la correspondance sémantique améliorée pour la fonctionnalité Demander Q&R dans Tableau Pulse.Pour plus d’informations, voir [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
- **Clients Tableau Cloud+ et Tableau+ :** les clients Tableau Cloud+ et Tableau+ peuvent configurer Tableau Agent dans Pulse ainsi que d’autres fonctionnalités d’IA générative et de Tableau Agent.Ces fonctionnalités nécessitent des étapes de configuration supplémentaires dans Salesforce et sont décrites dans la rubrique [Configurer les sites Tableau Cloud pour l’IA](#GenAI_config_SF_Tab).

**Accès à Tableau Agent dans d’autres applications**

- **Tableau Desktop** (à partir de la version 2025.1) : les utilisateurs connectés à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+ avec l’IA activée pourront accéder à Tableau Agent et configurer les paramètres pour Tableau Agent dans les tableaux de bord (à partir de la version 2026.2.4).Pour plus de détails, voir [Créer des vues et explorer les données avec Tableau Agent](https://help.tableau.com/current/pro/desktop/fr-fr/desktop_einstein.htm) dans l’aide de Tableau Desktop et de la création Web.
- **Tableau Prep** (à partir de la version 2025.2) : les utilisateurs qui sont connectés à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+ avec l’IA activée peuvent accéder à Tableau Agent dans Tableau Prep Builder et dans Tableau Cloud pour la création Web Tableau Prep afin de nettoyer et de transformer les données.Pour plus d’informations sur cette fonctionnalité, consultez [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm) dans l’aide de Tableau Prep.
- **Tableau Server** (à partir de la version 2025.3) : utilisez Tableau Agent lorsque vous vous connectez à Tableau Server avec l’IA activée.Pour plus d’informations sur l’utilisation de Tableau Agent avec Tableau Server, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-fr/sites_gai_server.htm).

## Prérequis pour l’activation de l’IA dans Tableau Cloud

**Remarque** : la fonction IA dans Tableau n’est pas disponible pour les utilisateurs de Government Cloud.

Les clients de Tableau Cloud disposent de plusieurs options pour configurer l’IA générative sur leurs sites.Les étapes nécessaires dépendent des fonctionnalités auxquelles vous avez accès et que vous souhaitez utiliser.

- Les fonctionnalités de Tableau Pulse, telles que les résumés d’insights et une meilleure correspondance sémantique pour la fonctionnalité Demander Q&R, doivent être activées dans les paramètres du site Tableau Cloud, mais ne nécessitent pas de connexion à une organisation Salesforce.
- Tableau Agent dans Pulse doit être activé dans les paramètres du site Tableau Cloud et nécessite également une connexion à une organisation Salesforce.Pour plus d’informations, consultez [Configurer les sites Tableau Cloud pour l’IA](#GenAI_config_SF_Tab) et [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-ai).
- Pour utiliser l’IA générative avec d’autres fonctionnalités telles que la création Web Tableau Cloud, Tableau Prep et Tableau Catalog, vous devez disposer de Tableau Cloud+ ou Tableau+ et effectuer la configuration requise à la fois dans Tableau et dans Salesforce.Vous trouverez les instructions dans la rubrique [Configurer les sites Tableau Cloud pour l’IA](#GenAI_config_SF_Tab).Pour activer IA dans Tableau pour ces fonctionnalités, vous aurez besoin des éléments suivants :
    
    - Un site Tableau Cloud avec Tableau Cloud+ ou Tableau+.Pour plus d’informations, consultez [À propos de l’édition Tableau Cloud+](https://help.tableau.com/current/online/fr-fr/to_tab_cloud_plus_features.htm) ou [À propos de Tableau+](https://help.tableau.com/current/online/fr-fr/to_tab_plus_features.htm)
    - Une organisation Salesforce sur laquelle l’IA générative Einstein a été configurée.Lorsque vous achetez Tableau Cloud+ ou Tableau+, une organisation Salesforce est mise en service pour vous si vous n’en possédez pas déjà une, mais il vous faudra la configurer pour l’IA générative Einstein.Les instructions ci-dessous vous guident tout au long de cette procédure.
    - Une instance Data Cloud.Lorsque vous achetez Tableau Cloud+ ou Tableau+, une instance Data Cloud est fournie si vous n’en possédez pas déjà une.
    - Les autorisations et informations d’identification appropriées pour Tableau et Salesforce.Elles sont expliqués ci-dessous.
    
    Pour des instructions complètes, consultez [Configurer les sites Tableau Cloud pour l’IA](#GenAI_config_SF_Tab) ci-dessous.

### Autorisations et informations d’identification pour la connexion à Tableau et Salesforce

Pour connecter votre organisation Salesforce à votre site Tableau, vous aurez besoin des informations d’identification utilisateur avec les autorisations et rôles suivants :

- **Tableau** : rôle _Administrateur de site Tableau Cloud (Explorer ou Creator)_.Pour en savoir plus sur la configuration de ce rôle sur le site et ses autorisations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_site_roles.htm).
- **Salesforce** : autorisation _Personnaliser l’autorisation du profil d’application_.Pour plus d'informations sur cette autorisation, consultez [Capacités utilisateur avec l'autorisation de profil « Personnaliser l'application »](https://help.salesforce.com/s/articleView?id=000386451&type=1) dans l'aide de Salesforce.
    
    Si le message d’erreur « API\_CURRENTLY\_DISABLED: API is disabled for this Use » (l’API est désactivée pour cet utilisateur) s’affiche lorsque vous tentez de vous connecter à votre organisation Salesforce, vérifiez le profil d’utilisateur sous Système > Autorisations système et assurez-vous que la case API activée est cochée.

**Remarque** : lorsque l’organisation Salesforce est provisionnée pour les clients Tableau Cloud+ ou Tableau+, l’autorisation Personnaliser l’application doit déjà avoir été attribuée à l’utilisateur administrateur créé.Pour plus d'informations sur cette autorisation, voir [Autorisations personnalisées](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5) et [Octroi d'autorisations dans les paramètres personnalisés](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5) dans l'aide de Salesforce.

## Configurer les sites Tableau Cloud pour l’IA

Pour profiter pleinement de l’IA générative dans Tableau, vous devez apporter des modifications de configuration à la fois dans Salesforce et sur votre site Tableau Cloud.Il s’agit d’un processus en plusieurs étapes, décrites en détail dans les procédures suivantes.Ces options sont disponibles pour les clients Tableau+.

En bref, la configuration comporte deux parties principales : la configuration de l’IA générative Einstein dans Salesforce, puis sa configuration sur votre site Tableau Cloud.

**Remarque** : si vous utilisez déjà une instance de Salesforce avec Tableau+, vous devrez collaborer avec votre administrateur Salesforce pour vérifier que la configuration de l’organisation Salesforce est correcte.Une fois que l’administrateur Salesforce a terminé la configuration de l’organisation Salesforce, il peut fournir un ensemble d’informations d’identification pour un utilisateur Salesforce disposant des autorisations requises à l’administrateur Tableau.L’administrateur Tableau peut ensuite utiliser ces informations d’identification afin d’activer la connexion pour la fonctionnalité IA dans Tableau et cette organisation Salesforce.

Voici un aperçu de ces étapes, suivi d’instructions détaillées :

- Configurer l’IA générative Einstein dans Salesforce :
    
    [Étape 1 : Activer votre organisation Salesforce](#GenAI_activate_SForg).
    
    [Étape 2 : Configurer un utilisateur Architecte Data Cloud](#setup_dc_permissions).
    
    [Étape 3 : Activer Data Cloud](#GenAI_enable_DC).
    
    [Étape 4 : Configurer votre organisation Salesforce](#configure_SF_org).

- [Configurer IA dans Tableau](#GenAI_config_Tab)

### Configurer l’IA générative Einstein dans Salesforce

Pour configurer l’IA générative Einstein pour votre organisation Salesforce, procédez comme suit.

#### Étape 1 : Activer votre organisation Salesforce

Une fois votre achat terminé, Salesforce vous envoie par e-mail une invitation pour activer votre nouvelle organisation Salesforce, si vous ne l’avez pas déjà fait.L’activation mettra en service votre organisation Salesforce et finalisera la création de votre utilisateur d’organisation Salesforce.

**Remarque** : si vous avez fourni une organisation Salesforce, demandez à votre administrateur Salesforce d’activer Data Cloud et l’IA générative Einstein.Si votre organisation est configurée en tant que Data Cloud One Companion, vous devez suivre les étapes de configuration de l’IA générative dans l’organisation d’origine à laquelle elle est connectée.Pour plus d’informations, consultez le contenu consacré à [Data Cloud One](https://help.salesforce.com/s/articleView?language=fr&id=data.c360_a_data_cloud_one.htm&type=5) dans l’aide de Salesforce.

#### Étape 2 : Configurer un utilisateur Architecte Data Cloud

Pour activer Data Cloud, vous devez disposer de l’ensemble d’autorisations Architecte Data Cloud.Si vous ne voyez pas Data Cloud dans votre menu de configuration, suivez les étapes de cette section.Sinon, passez à la section suivante pour activer Data Cloud.

Pour plus d’informations sur les ensembles d’autorisations Data Cloud, consultez [Ensembles d’autorisations standard Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) dans l’aide de Salesforce.

![Le menu de configuration de Salesforce.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_data_cloud_setup2.png)

##### Ajouter l’ensemble d’autorisations Architecte Data Cloud à un utilisateur

1. Dans le coin supérieur droit, cliquez sur l’icône Configuration![Icône d’engrenage Configuration de Salesforce](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_icon_19x20.png).
2. Sélectionnez Configuration dans le menu déroulant.
    
    ![L’option du menu de configuration de Salesforce.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_data_cloud_setup3.png)
3. Dans la zone Recherche rapide, saisissez Utilisateurs, puis sélectionnez **Utilisateurs** dans les résultats.
    
    ![Le menu de configuration des utilisateurs](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_users.png)
4. Dans la page Utilisateurs, sélectionnez l’utilisateur qui doit disposer des autorisations Data Cloud.Cliquez sur Nom d’utilisateur ou Alias pour ouvrir et modifier le profil d’utilisateur.
    
    ![Page de liste des utilisateurs administrateurs dans Salesforce.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_user_list.png)
5. Pour afficher les ensembles d’autorisations attribués à l’utilisateur, dans la page Profil d’utilisateur, survolez Attribution d’ensembles d’autorisations, puis sélectionnez Modifier les attributions.Si l’ensemble d’autorisations Architecte Data Cloud ou Administrateur Marketing Data Cloud est déjà attribué à l’utilisateur, il devrait apparaître dans les 5 premiers ensembles d’autorisations.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_user_permissions.png)
6. Dans la page Ensembles d’autorisations, sélectionnez l’ensemble d’autorisations Architecte Data Cloud dans Ensembles d’autorisations disponibles, puis sélectionnez la flèche Ajouter pour l’ajouter à Ensembles d’autorisations activés.Sélectionnez ensuite Enregistrer.
    
    ![La page Ensembles d’autorisations dans Salesforce.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_add_permissions.png)

Vous devriez maintenant voir Configuration de Data Cloud dans le menu Configuration.

![Menu de configuration de Salesforce avec l’option de menu Configuration de Data Cloud mise en surbrillance](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_data_cloud_setup.png)

#### Étape 3 : Activer Data Cloud

Activez Data Cloud dans l’organisation Salesforce que vous avez mise en service.L’ensemble d’autorisations Architecte Data Cloud doit être attribué aux utilisateurs pour qu’ils puissent activer Data Cloud.Pour plus d’informations sur la configuration de Data Cloud dans Salesforce, consultez [Configuration et activation de Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) dans l’aide de Salesforce.

1. Connectez-vous à votre organisation Salesforce dans Salesforce.
2. Dans le coin supérieur droit, cliquez sur l’icône Configuration![Icône d’engrenage Configuration de Salesforce](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_icon.png).
3. Sélectionnez Configuration de Data Cloud dans le menu déroulant.Si vous ne voyez pas cette option, les autorisations Data Cloud n’ont peut-être pas été configurées pour vos utilisateurs.Si tel est le cas, suivez les étapes de l’article [Étape 2 : Configurer un utilisateur Architecte Data Cloud](#setup_dc_permissions).
    
    ![Menu de configuration de Salesforce avec l’option de menu Configuration de Data Cloud mise en surbrillance](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_data_cloud_setup.png)
4. Dans la page de configuration de Data Cloud, en bas à gauche, sélectionnez Premiers pas pour commencer à mettre en service le Data Cloud de votre organisation.Cette opération peut prendre quelques minutes.
    
    ![Page de configuration de Data Cloud dans l’organisation Salesforce.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_datacloud.png)

Le processus s’exécute automatiquement.Une fois le processus terminé, votre page se présente comme suit.

![L’écran Bienvenue dans Data Cloud une fois la configuration initiale terminée.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_datacloud2.png)

#### Étape 4 : Configurer votre organisation Salesforce

Configurez votre organisation Salesforce pour activer l’IA générative Einstein.Vous devez configurer Data Cloud pour pouvoir activer la couche de confiance Einstein, configurer le masquage des données et activer la collecte et le stockage des données de l’IA générative Einstein.

Vous devrez effectuer les opérations suivantes :

- Activer l’IA générative Einstein pour synchroniser Einstein et Data Cloud et utiliser les fonctionnalités d’IA générative.
- Configurer la couche de confiance Einstein et configurer le masquage des données pour les données à caractère personnel (PII).
- (facultatif) Activer la collecte et le stockage des données Einstein pour stocker vos données d’audit et de commentaires sur l’IA générative Einstein dans Data Cloud.

Pour plus d’informations, consultez [Configurer la couche de confiance Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5) dans l’aide de Salesforce.

##### Activer Einstein

1. Dans votre organisation Salesforce, si vous n’êtes pas déjà dans les pages de configuration, sélectionnez l’icône Setup![Icône d’engrenage Configuration de Salesforce](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_icon.png) (Configuration) dans le coin supérieur droit de la page.Sélectionnez ensuite Setup (Configuration) dans le menu déroulant.
2. Dans la zone de recherche rapide de configuration, saisissez Einstein Setup (Configuration d’Einstein) puis sélectionnez Einstein Setup (Configuration d’Einstein) dans les résultats.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_einstein.png)
3. Cochez Turn on Einstein (Activer Einstein).

![Boîte de dialogue Configuration d’Einstein avec des options pour activer l’IA générative, la confiance et l’audit d’Einstein](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_einstein_setup.png)

##### Configurer la couche de confiance Einstein

La Couche de confiance Einstein identifie et masque les informations sensibles dans les invites avant de les envoyer au modèle de langage de grande taille (LLM).La Couche de confiance Einstein utilise le masquage des données pour protéger les données sensibles, telles que les données à caractère personnel (DCP), contre l’exposition à des LLM externes.Effectuez cette étape pour renforcer la confiance dans votre IA générative et personnaliser les contrôles de confidentialité des données qui sont intégrés à l’expérience de l’utilisateur final.

**Remarque** : vous devez configurer Data Cloud avant de pouvoir activer la couche de confiance Einstein et configurer le masquage des données.

1. Dans la page de configuration d’Einstein, dans la section Configurer les paramètres de la couche de confiance Einstein, sélectionnez Accéder à la couche de confiance Einstein.
2. Dans la page Couche de confiance Einstein, activez Masquage des données du grand modèle de langage et définissez les options de masquage pour votre organisation.
    
    ![Couche de confiance Einstein et page des paramètres de masquage des données à caractère personnel.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_trust_pii_2.png "Couche de confiance Einstein et paramètres de masquage des données à caractère personnel.")

##### Activer la collecte et le stockage des données de l’IA générative Einstein

Suivez l’utilisation de l’IA générative dans votre organisation Salesforce et assurez-vous que cette utilisation est conforme à vos politiques de sécurité, de confidentialité, de réglementation et de gouvernance de l’IA.Cette fonctionnalité peut consommer des crédits Data Cloud.Pour plus d’informations, consultez [Utilisation d’IA dans Tableau](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage.htm).

**Remarque** : vous devez configurer Data Cloud avant de pouvoir activer la collecte et le stockage des données de l’IA générative Einstein.

1. Dans la zone de recherche rapide de configuration, saisissez Einstein Audit (Audit Einstein) puis sélectionnez Einstein Audit, Analytics, and Monitoring Setup (Configuration de l’audit, de l’analytique et de surveillance Einstein) dans les résultats.
    
    ![Zone de recherche rapide de configuration de l’organisation Salesforce recherchant la page de feedback Einstein.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_feedback.png)
2. Sur la page Einstein Audit, Analytics, and Monitoring Setup (Configuration de l’audit, de l’analytique et de surveillance Einstein), activez Audit and Feedback (Audit et commentaires).Il peut s’écouler quelques heures avant que les données d’audit de l’IA générative Einstein soient disponibles dans Data Cloud.
    
    ![Page Feedback Einstein dans l’organisation Salesforce.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_sf_setup_feedback2.png)

### Configurer IA dans Tableau

Activez la fonctionnalité d’IA générative pour des fonctionnalités spécifiques dans Tableau Cloud en suivant les procédures ci-dessous.Pour certaines fonctionnalités, vous pouvez choisir de l’activer pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site.Pour plus d’informations, consultez [Activer IA dans Tableau pour les utilisateurs d’un groupe](#AI_user_groups).

**Remarque :** cette fonctionnalité utilise l’IA générative, basée sur la couche de confiance Einstein. Vos données restent entièrement sécurisées grâce à des contrôles de données et de confidentialité parfaitement intégrés à l’expérience utilisateur. Pour plus d’informations, consultez [Couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-fr/tableau_gai_einstein_trust_layer.htm).

1. Connectez-vous à Tableau Cloud en tant qu’administrateur de site.
2. Sur le site où vous souhaitez activer les fonctionnalités d’IA générative, sélectionnez Paramètres.
3. (Facultatif) Dans la section Paramètre d’IA par fonctionnalité, sélectionnez le menu Actions![Menu Actions.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_actions_menu_24x13.png), puis sélectionnez Activer à côté de Tableau Pulse : résume les insights des principales métriques et Tableau Pulse : permet d’obtenir des correspondances sémantiques plus pertinentes sur les insights dans toutes les langues en réponse à des questions.Ces fonctionnalités ne nécessitent pas d’organisation Salesforce.
4. Connectez-vous à votre organisation Salesforce.
    
    - Cliquez sur Connexion à Salesforce.
    - Dans la page Connexion|Salesforce, saisissez les informations d’identification utilisateur de l’organisation Salesforce.
        
        - L’autorisation de profil Personnaliser l’application doit être attribuée à votre ID utilisateur Salesforce.Pour plus d'informations, voir [Capacités utilisateur avec l'autorisation de profil « Personnaliser l'application »](https://help.salesforce.com/s/articleView?id=000386451&type=1) dans l’aide de Salesforce.
        - L’IA générative Einstein doit être activée dans votre organisation Salesforce.
        
        ![Page de connexion Salesforce avec des champs de nom d’utilisateur et mot de passe et un bouton de connexion bleu.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_login_sf.png)
    - Dans la page Autoriser l’accès, sélectionnez Autoriser.
    - Après vous être connecté avec succès à votre organisation Salesforce, vous pouvez également modifier, tester ou supprimer votre connexion selon vos besoins.
        
        ![Paramètre de site IA dans Tableau montrant la section Connexion.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. Pour chaque fonctionnalité d’IA dans Tableau que vous souhaitez activer, sélectionnez le menu Actions ![Menu Actions](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_actions_menu.png), puis sélectionnez Activer.Faites votre choix parmi les fonctionnalité suivantes :
    
    - Tableau Agent dans Pulse : découvrir des insights approfondis à l’aide de l’analytique conversationnelle : permet aux utilisateurs la possibilité d’explorer des groupes de métriques à l’aide de Tableau Agent dans Pulse.Tableau Agent dans Pulse utilise des algorithmes statistiques pour examiner des métriques regroupées et découvrir des insights pertinents, intéressants et méritant d’être analysés.Pour plus d’informations sur cette fonctionnalité, consultez [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
        
        **Remarque :** Q&R avancé (Découverte) a été renommé Tableau Agent dans Pulse.Les fonctionnalités restent identiques.Seul le nom a changé.
    - Création Web Tableau : crée des visualisations ou exécute des tâches en utilisant une UI conversationnelle : permet aux utilisateurs de créer des visualisations et de créer et comprendre des calculs avec l’aide de Tableau Agent dans la création Web Tableau Cloud et dans Tableau Desktop (à partir de la version 2025.1).Pour plus d’informations sur Tableau Agent, consultez [Explorer vos données avec Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm).
    - Tableau Agent dans les tableaux de bord : fournit des résumés et des insights sur les tableaux de bord et permet aux utilisateurs de poser des questions sur leurs données en langage naturel : permet aux consommateurs de tableaux de bord d’obtenir rapidement une présentation ou des insights sur leurs tableaux de bord, et d’interroger la source de données sous-jacente pour poser des questions sur leurs données.Les auteurs de tableaux de bord peuvent contrôler l’accès à ces fonctionnalités et configurer les feuilles de calcul et les insights à inclure.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_narratives_overview.htm).
        
        **Remarque** : Tableau Agent dans les tableaux de bord nécessite que les utilisateurs disposent des autorisations Accès à l’IA et Requête sur les données complètes sur tous les classeurs où ils souhaitent utiliser Tableau Agent.L’autorisation Requête sur les données complètes garantit que l’agent a accès aux données sous-jacentes nécessaires pour fonctionner.En tant qu’administrateur, vous pouvez également configurer une option permettant aux utilisateurs de demander des autorisations d’accès directement dans Tableau Agent.Pour plus d’informations, consultez [Permettre aux utilisateurs de demander des autorisations d’accès à Tableau Agent dans les tableaux de bord](#request_permissions) et [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm#DashboardAgent).
    - Tableau Agent dans Tableau Prep : suggère des étapes de nettoyage et de transformation de vos données : permet aux utilisateurs de nettoyer leurs données, de créer des champs calculés et de concevoir des flux avec l’aide de Tableau Agent.Cette fonctionnalité est disponible dans la création Web Tableau Prep dans Tableau Cloud et dans Tableau Prep Builder (à partir de la version 2025.2).Pour plus d’informations sur Tableau Agent dans Tableau Prep, consultez [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm).
    - Tableau Agent dans Tableau Catalog : rédiger des descriptions de ressources : permet aux utilisateurs de générer automatiquement des descriptions pour les sources de données, les classeurs et les tables.Pour plus d’informations sur l’IA générative dans Tableau Catalog, consultez [Gérer le contenu Web](https://help.tableau.com/current/pro/desktop/fr-fr/qs_content_page.htm).
    - Tableau Knowledge : Gérer et optimiser la connaissance de l’entreprise pour améliorer la précision de l’agent IA : utilisez Tableau Knowledge pour créer des graphes de connaissances connectés qui associent le contenu fiable de Tableau Cloud (classeurs, sources de données, feuilles) avec le contexte organisationnel et les préférences d’entreprise.Pour plus d’informations, consultez l’article « À propos de Tableau Knowledge ».
        
        ![Section des paramètres de site « IA dans Tableau » affichant la liste des fonctionnalités d’IA disponibles.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_agent_264.1.png)

#### Activer IA dans Tableau pour les utilisateurs d’un groupe

Vous pouvez activer les fonctionnalités d’IA dans Tableau pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site.Actuellement, cette option est disponible pour Tableau Agent dans Pulse (fonctionnalités sélectionnées), Tableau Agent dans la création et Tableau Agent dans les fonctionnalités Tableau Prep.Pour savoir comment créer un groupe d’utilisateurs pour ces fonctionnalités d’IA dans Tableau, consultez [Créer un groupe et y ajouter des utilisateurs](https://help.tableau.com/current/online/fr-fr/to_add_users_groups.htm).

1. Sous IA dans Tableau, sélectionnez le menu Actions![Menu Actions.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_actions_menu_24x13.png)de la fonctionnalité pour laquelle vous souhaitez définir l’accès de groupe.
2. Si la fonctionnalité n’est pas activée, sélectionnez Activer.
3. Sélectionnez à nouveau le menu Actions![Menu Actions.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_actions_menu_24x13.png), puis sélectionnez Sélectionner un groupe d’utilisateurs.
    
    ![Menu Sélectionner un groupe d’utilisateurs.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_actions_group_menu.png)
4. Dans la boîte de dialogue Sélectionner un groupe d’utilisateurs, sélectionnez un seul groupe d’utilisateurs, puis cliquez sur Appliquer.Seuls les utilisateurs de ce groupe d’utilisateurs pourront accéder à Tableau Agent pour la zone de fonctionnalité sélectionnée.Tous les autres utilisateurs peuvent éventuellement cliquer sur l’icône Tableau Agent, mais recevront une erreur d’autorisation.
    
    ![Boîte de dialogue Sélectionner un groupe d’utilisateurs.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_select_user_groups.png)
5. Cliquez sur Enregistrer en haut de la page pour enregistrer vos paramètres de site.

#### Permettre aux utilisateurs de demander des autorisations d’accès à Tableau Agent dans les tableaux de bord

Pour utiliser Tableau Agent dans les tableaux de bord, les utilisateurs doivent recevoir les deux autorisations Accès à l’IA et Requête sur les données complètes pour le classeur.Vous pouvez permettre aux utilisateurs qui ouvrent Tableau Agent sans ces autorisations de les demander directement depuis la vue de tableau de bord.Lorsque l’autorisation est activée, l’utilisateur verra une option Demander l’accès lorsqu’il ouvre Tableau Agent dans un tableau de bord.Un e-mail de demande d’accès est envoyé au propriétaire du contenu ou du projet, qui peut alors lui accorder les autorisations nécessaires.

1. Connectez-vous à votre site Tableau Cloud en tant qu’administrateur de site.
2. Dans le volet de navigation, cliquez sur Paramètres.
3. Dans l’onglet Général, faites défiler jusqu’à la section Demander l’accès aux fonctionnalités IA.
4. Cochez la case Autoriser les utilisateurs à demander des autorisations Accès à l’IA et Requête sur les données complètes.
    
    ![Boîte de dialogue Paramètres du site pour activer l’option Demander l’accès aux fonctionnalités IA.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_dashboard_site_settings_request_access.png)
5. En haut ou en bas de la page Paramètres, cliquez sur Enregistrer.

## Activer IA dans Tableau avec une version d’évaluation sur un nouveau site Tableau Cloud

Vous pouvez tester IA dans Tableau sur un nouveau site Tableau en vous inscrivant à un essai gratuit de Tableau Cloud.Pour démarrer votre essai, [remplissez ce formulaire](https://www.tableau.com/fr-fr/products/trial) ou contactez votre responsable de compte.Une fois inscrit, vous aurez accès à un nouveau site Tableau Cloud.

En tant qu’utilisateur de la version d’évaluation, vous bénéficiez d’une configuration déjà largement définie pour vous.Bien que les demandes soient gratuites avec la version d’essai, des limites peuvent s’appliquer au nombre de demandes que vous pouvez adresser par heure.

La version d’essai du nouveau site de Tableau Cloud comprend les fonctionnalités suivantes d’IA dans Tableau.

- Tableau Agent dans Pulse.Les résumés d’insights Tableau Pulse et la correspondance sémantique de Tableau Pulse, lorsque vous posez des questions, ne nécessitent pas Tableau+. Vous n’avez donc pas besoin d’un site d’essai pour activer ces fonctionnalités.
- Fonctionnalités Tableau Agent dans la création Web, Tableau Desktop (à partir de la version 2025.1), and Tableau Prep Builder (à partir de la version 2025.2).
- Tableau Agent dans les tableaux de bord.

Les fonctionnalités et options suivantes ne sont pas disponibles pendant l’expérience de la version d’évaluation :

- Tableau Agent dans Tableau Catalog
- Tableau Knowledge
- Masquage des données personnalisées
- Piste d’audit dans Data Cloud

> [!TIP]
> 
> **Conseil :** vous ne pouvez pas ajouter une version d’évaluation des fonctionnalités d’IA dans Tableau à un site existant.Vous pouvez toutefois essayer Tableau Agent dans Pulse sur un site existant.Pour plus d’informations, consultez [Essayer Tableau Agent sur un site existant](#Try-AI-Discover).

Pour commencer à utiliser IA dans Tableau, procédez comme suit :

1. Connectez-vous à votre site Tableau Cloud d’évaluation en tant qu’administrateur de site.
2. Sélectionnez Paramètres.
3. Dans la section IA dans Tableau, Paramètres d’IA par fonctionnalité, sélectionnez le menu Actions![Menu Actions](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_actions_menu.png), puis sélectionnez Activer.
    
    **Remarque** : pour certaines fonctionnalités, vous pouvez choisir de l’activer pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site.Pour plus d’informations, consultez [Activer IA dans Tableau pour les utilisateurs d’un groupe](#AI_user_groups).
    
    ![Page des paramètres du site IA dans Tableau où vous pouvez activer les fonctionnalité IA pour votre site d’évaluation.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_admin_trials_264.1.png)
4. Faites votre choix parmi les fonctionnalité suivantes :
    
    - Synthèses d’insights Tableau Pulse : résume les principaux insights concernant les métriques auxquelles les utilisateurs sont abonnés : permet aux utilisateurs de consulter leurs synthèses d’insights personnalisées et d’obtenir une vue d’ensemble rapide des changements importants intervenus dans leurs métriques.Pour plus d’informations sur l’IA générative dans Tableau Pulse, consultez [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
    - Correspondance sémantique Tableau Pulse : obtenir des correspondances plus pertinentes sur les insights dans n’importe quelle langue avec Demander Q&R : permet aux utilisateurs d’obtenir les meilleurs résultats sémantiques lorsqu’ils utilisent Demander Q&R pour explorer une seule statistique, dans n’importe quelle langue.Pour plus d’informations sur cette fonctionnalité, consultez [Activer les correspondances sémantiques améliorées pour la fonctionnalité Demander Q&R dans Tableau.](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau)
    - Tableau Agent dans Pulse : découvrir des insights approfondis à l’aide de l’analytique conversationnelle : permet aux utilisateurs la possibilité d’explorer des groupes de métriques à l’aide de Tableau Agent dans Pulse et de découvrir des informations exploitables pertinentes, intéressantes et méritant d’être analysées.Pour plus d’informations sur cette fonctionnalité, consultez [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
    - Tableau Agent dans la création : crée des visualisations ou exécute des tâches pour vous en utilisant une UI conversationnelle : permet aux utilisateurs de créer des visualisations et de créer et comprendre des calculs avec l’aide de Tableau Agent.Pour plus d’informations sur Tableau Agent dans la création Web Tableau Cloud, consultez [Explorer vos données avec Tableau Agent](https://help.tableau.com/current/online/fr-fr/web_author_einstein.htm).
    - Tableau Agent dans les tableaux de bord : fournit des résumés et des insights sur les tableaux de bord et permet aux utilisateurs de poser des questions sur leurs données en langage naturel : permet aux consommateurs de tableaux de bord d’obtenir rapidement une présentation ou des insights sur leurs tableaux de bord, et d’interroger la source de données sous-jacente pour poser des questions sur leurs données.Les auteurs de tableaux de bord peuvent contrôler l’accès à ces fonctionnalités et configurer les feuilles de calcul et les insights à inclure.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboard_narratives_overview.htm).Vous devez d’abord choisir d’activer cette fonctionnalité.
        
        **Remarque** : Tableau Agent dans les tableaux de bord nécessite que les utilisateurs disposent des autorisations Accès à l’IA et Requête sur les données complètes sur tous les classeurs où ils souhaitent utiliser Tableau Agent.L’autorisation Requête sur les données complètes garantit que l’agent a accès aux données sous-jacentes nécessaires pour fonctionner.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm#DashboardAgent).
    - Tableau Agent dans Tableau Prep : suggère des étapes de nettoyage et de transformation de vos données : permet aux utilisateurs d’utiliser Tableau Agent pour les aider à nettoyer leurs données, à générer des champs calculés et à créer des flux.Cette fonctionnalité est disponible dans la création Web Tableau Prep dans Tableau Cloud et dans Tableau Prep Builder (à partir de la version 2025.2).Pour plus d’informations sur Tableau Agent dans Tableau Prep, consultez [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm).
5. Accédez à un classeur Tableau, un tableau de bord ou un flux Tableau Prep et sélectionnez l’icône Tableau Agent ![Icône Tableau Agent.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_desktop_agent_icon.png) pour ouvrir le volet Tableau Agent et saisir une demande.Dans Tableau Prep Builder, les utilisateurs doivent être connectés au site Cloud avec la fonctionnalité IA dans Tableau activée pour voir l’icône.

**Important** : pour utiliser IA dans Tableau sur votre site de production après l’expiration de votre version d’évaluation, vous devrez acheter Tableau Cloud+ ou Tableau+, vous connecter à une organisation Salesforce sur laquelle l’IA générative Einstein est configurée et suivre les étapes de configuration décrites ci-dessus dans cette rubrique.

## Essayer Tableau Agent sur un site existant

Vous pouvez essayer Tableau Agent dans Pulse sur votre site Tableau existant avec le paramètre de site Essayer l’IA.Cet essai gratuit dure 60 jours et est limité à Tableau Agent dans Pulse.Pour en savoir plus, consultez [Essayer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/tableau_gai_trial.htm).Tableau Agent dans Pulse s’appelait auparavant Q&R avancé (Découverte).

> [!TIP]
> 
> **Conseil :** essayer l’IA pour les sites Tableau existants ne donne pas accès à Tableau Agent pour la création Web ou les tableaux de bord.Pour essayer d’autres fonctionnalités d’IA dans Tableau, vous devez vous inscrire à un essai pour le nouveau site de Tableau Cloud.Pour plus d’informations, consultez [Activer IA dans Tableau avec une version d’évaluation sur un nouveau site Tableau Cloud](#GenAI_trial).

Si vous n’avez pas Tableau+, mais que vous disposez d’un site Tableau Cloud existant, vous pouvez essayer Tableau Agent avec le paramètre de site Essayer l’IA.

Vous pouvez essayer les fonctionnalités d’IA dans Tableau suivantes :

- Tableau Agent dans Pulse
- Tableau Agent dans Tableau Prep (version 2026.3.1 et versions ultérieures)

Cet essai gratuit dure 60 jours et est limité à ces fonctionnalités de Tableau Agent.Tableau Agent dans Pulse s’appelait auparavant Q&R avancé (Découverte).Pour en savoir plus, consultez [Essayer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-fr/tableau_gai_trial.htm).Pour plus d’informations sur Tableau Agent dans Tableau Prep, consultez [Essayer Tableau Agent dans Prep gratuitement](https://help.tableau.com/current/prep/fr-fr/prep_einstein.htm#try-tableau-agent-in-prep-for-free).

### Démarrer votre version d’évaluation

**Remarque** : avant de lancer la version d’évaluation de Tableau Pulse, assurez-vous qu’il est déjà configuré sur votre site.Pour savoir comment activer Tableau Pulse, consultez [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-fr/pulse_set_up.htm).

Il n’est pas possible de mettre l’essai en pause une fois qu’il a démarré.Le démarrage de la version d’évaluation active automatiquement Tableau Agent dans Pulse et Tableau Agent dans Tableau Prep pour votre site.Vous pouvez désactiver des fonctionnalités individuelles une fois que vous avez démarré la version d’évaluation.La version d’évaluation se poursuivra toutefois pendant toute la durée de 60 jours.

1. Dans le volet de navigation Tableau Cloud, sélectionnez Paramètres.
2. Sous IA dans Tableau > Essayer l’IA, sélectionnez Démarrer l’essai gratuit.
3. En haut de la page Paramètres, cliquez sur Enregistrer.
    
    ![Paramètre de site IA dans Tableau pour essayer l’IA gratuitement.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

Aucune autre configuration n’est requise pour la version d’évaluation.Le fonction IA dans Tableau est pilotée par l’IA générative d’Einstein dans Salesforce, mais vous n’avez pas besoin de connecter votre site Tableau à Salesforce pendant la durée de la période d’essai.La version d’évaluation se connecte automatiquement à une organisation Salesforce partagée.

### Limiter la version d’évaluation à des utilisateurs spécifiques

Par défaut, Tableau Agent dans Tableau Pulse et Tableau Prep est disponible pour tous les utilisateurs de votre site.Si vous souhaitez que seul un sous-ensemble de vos utilisateurs puisse tester Tableau Agent dans Tableau Prep, vous pouvez limiter l’accès à des groupes d’utilisateurs spécifiques.

1. Dans le volet de navigation Tableau Cloud, sélectionnez Paramètres.
2. Sous IA dans Tableau > Paramètres d’IA par fonctionnalité, sélectionnez le menu Actions (...) de votre fonctionnalité.
3. Sélectionnez Accès utilisateur.
4. Sélectionnez les groupes d’utilisateurs auxquels limiter l’accès, puis sélectionnez Appliquer.
    
    ![Boîte de dialogue Sélectionner un groupe d’utilisateurs.](/tableau/current/fr-fr/online/fr-fr/Img/tab_gai_site_setting_select_user_groups.png)
5. En haut de la page Paramètres, cliquez sur **Enregistrer**.