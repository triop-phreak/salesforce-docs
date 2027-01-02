---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2cec6b0c5ffcf4c403b5b4708dd98b90ee96ac20b01b2a66de93674e868a1c17
title: Activer l’IA dans Tableau pour votre site
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/setup_tabAI_site_setting.md
canonical_url: https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37bd09e74a53077f48edcccae31cb4692db6e936a3d253056bf3a7d183a0e7fd
description: Turn on AI in Tableau for your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Activer l’IA dans votre site Tableau Cloud

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

L’IA dans Tableau intègre des fonctionnalités fiables d’IA générative à l’ensemble de la plateforme Tableau.L’IA dans Tableau peut améliorer l’analyse de vos données en suggérant des étapes pour vous aider à nettoyer vos données dans les flux Tableau Prep, en créant des calculs pour les flux Tableau Prep ou en créant une visualisation, en recommandant des questions perspicaces pour explorer vos données, en résumant les métriques essentielles, en créant des visualisations attrayantes directement à partir de vos ensembles de données, et vous aider à parcourir et obtenir des connaissances dans les tableaux de bord.

L’IA dans Tableau est optimisé par l’IA générative et bénéficie de la [couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust_layer.htm) et de ses contrôles de sécurité.Pour en savoir plus sur IA dans Tableau, consultez [IA dans Tableau](https://help.tableau.com/current/tableau/fr-ca/about_tableau_gai.htm).Pour obtenir des informations générales sur l’IA générative Einstein, consultez [À propos de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5) dans l’aide de Salesforce.

Cette rubrique comprend des procédures pour quatre scénarios différents et vous décrit les étapes nécessaires à la configuration de l’intelligence artificielle afin de l’utiliser dans Tableau Cloud dans chacun de ces scénarios.La procédure dépend des résultats que vous voulez obtenir :

- **Essayer l’IA gratuitement** : si vous êtes un client Tableau Cloud existant, mais vous n’avez pas Tableau+, vous pouvez démarrer une version d’évaluation de 60 jours de certaines fonctionnalités de Tableau Agent.Pour plus d’informations, consultez [Essayer Tableau Agent sur un site existant](#Try-AI-Discover).
- **Clients de la version d’évaluation :** Si vous essayez l’IA dans Tableau avec une version d’évaluation, consultez les instructions fournies plus loin dans la rubrique [Activer l’IA dans Tableau avec une version d’évaluation du nouveau site Tableau Cloud](#GenAI_trial).
- **Clients Tableau Pulse :** Les administrateurs de Tableau Cloud peuvent activer les résumés d’informations et une meilleure correspondance sémantique pour Demander Q et R dans Tableau Pulse.Pour plus de détails, voir [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
- **Clients Tableau Cloud+ et Tableau+ :** Les clients Tableau Cloud+ et Tableau+ peuvent configurer Tableau Agent dans Pulse, ainsi que d’autres fonctionnalités d’IA générative et de Tableau Agent.Ces fonctionnalités nécessitent des étapes de configuration supplémentaires dans Salesforce et sont décrites dans [Configuration des sites Tableau Cloud pour l’IA](#GenAI_config_SF_Tab).

**Accès à Tableau Agent dans d’autres applications**

- **Tableau Desktop** (version 2025.1 et versions ultérieures) : les utilisateurs connectés à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+ sur lequel l’IA est activée peuvent accéder à Tableau Agent et configurer les paramètres de Tableau Agent dans les tableaux de bord (version 2026.2.4 et versions ultérieures).Pour plus de détails, consultez [Créer des vues et explorer les données avec Tableau Agent](https://help.tableau.com/current/pro/desktop/fr-ca/desktop_einstein.htm) dans l’aide de Tableau Desktop et de la création Web.
- **Tableau Prep** (version 2025.2 et versions ultérieures) : les utilisateurs connectés à un site Tableau Cloud avec Tableau Cloud+ ou Tableau+ sur lequel l’IA est activée pourront accéder à Tableau Agent dans Tableau Prep Builder et dans Tableau Cloud pour la création Web avec Tableau Prep, pour faciliter le nettoyage et la transformation de leurs données.Pour plus d’informations sur cette fonctionnalité, consultez [Créer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-ca/prep_einstein.htm) dans l’aide de Tableau Prep.
- **Tableau Server** (version 2025.3 et versions ultérieures) : utilisez Tableau Agent lorsque vous vous connectez à Tableau Server sur lequel l’IA est activée.Pour plus d’informations sur l’utilisation de Tableau Agent avec Tableau Server, consultez [Activer l’IA dans votre site Tableau Server](https://help.tableau.com/current/server/fr-ca/sites_gai_server.htm).

## Conditions préalables à l’activation de l’IA dans Tableau Cloud

**Remarque** : L’IA dans Tableau n’est pas disponible pour les utilisateurs de Government Cloud.

Les clients de Tableau Cloud disposent de plusieurs options pour configurer l’IA générative sur leurs sites.Les étapes nécessaires dépendent des fonctionnalités auxquelles vous avez accès et que vous souhaitez utiliser.

- Les fonctionnalités de Tableau Pulse, telles que les résumés dde connaissances et une meilleure correspondance sémantique pour Demander Q et R, doivent être activées dans les paramètres du site Tableau Cloud, mais ne nécessitent pas de connexion à une organisation Salesforce.
- Tableau Agent dans Pulse doit être activé dans les paramètres du site Tableau Cloud et nécessite également une connexion à une organisation Salesforce.Pour plus d’informations, consultez [Configuration des sites Tableau Cloud pour l’IA](#GenAI_config_SF_Tab) et [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-ai).
- Pour utiliser l’IA générative avec d’autres fonctionnalités comme la création Web Tableau Cloud, Tableau Prep et Tableau Catalog, vous devez disposer de Tableau Cloud+ ou Tableau+ et les configurer dans Tableau et dans Salesforce.Pour obtenir des instructions, consultez [Configuration des sites Tableau Cloud pour l’IA](#GenAI_config_SF_Tab).Pour activer l’IA dans Tableau pour ces fonctionnalités, vous aurez besoin des éléments suivants :
    
    - Un site Tableau Cloud avec Tableau Cloud+ ou Tableau+.Pour plus d’informations, consultez [À propos de l’édition Tableau Cloud+](https://help.tableau.com/current/online/fr-ca/to_tab_cloud_plus_features.htm) ou [À propos de Tableau+](https://help.tableau.com/current/online/fr-ca/to_tab_plus_features.htm)
    - Une organisation Salesforce configurée pour l’IA générative Einstein.Lorsque vous achetez Tableau Cloud+ ou Tableau+, une organisation Salesforce est mise en service pour vous si vous n’en avez pas déjà une, mais vous devez la configurer pour l’IA générative Einstein.Les instructions ci-dessous vous guident dans ce processus.
    - Une instance Data Cloud.Lorsque vous achetez Tableau Cloud+ ou Tableau+, une instance Data 360 est fournie si vous n’en avez pas déjà une.
    - Les autorisations et informations d’identification appropriées pour Tableau et Salesforce.Elles sont expliquées ci-dessous.
    
    Pour des instructions complètes, accédez à [Configuration des sites Tableau Cloud pour l’IA](#GenAI_config_SF_Tab) ci-dessous.

### Autorisations et identifiants pour connecter Tableau et Salesforce

Pour connecter votre organisation Salesforce à votre site Tableau, vous aurez besoin des informations d'identification de l’utilisateur avec les rôles et autorisations suivants :

- **Tableau** : _Administrateur de site Tableau Cloud (rôle Explorer ou Creator)_.Pour plus d’informations sur ce rôle sur le site et les autorisations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-ca/users_site_roles.htm).
- **Salesforce** : Autorisation _Personnaliser le profil de l’application_.Pour plus d'informations sur cette autorisation, voir [User capabilities with 'Customize Application' Profile permission](https://help.salesforce.com/s/articleView?id=000386451&type=1) dans l'aide de Salesforce.
    
    Si une erreur « API\_CURRENTLY\_DISABLED: API is disabled for this User » s’affiche lorsque vous tentez de vous connecter à votre organisation Salesforce, vérifiez le profil d’utilisateur sous Système > Autorisations système et assurez-vous de cocher la case API activée.

**Remarque** : Lorsque l’entreprise Salesforce est mise en service pour les clients Tableau Cloud+ ou Tableau+, l’autorisation Personnaliser l’application devrait déjà être attribuée à l’utilisateur administrateur créé.Pour plus d'informations sur cette autorisation, voir [Custom Permissions](https://help.salesforce.com/s/articleView?id=sf.custom_perms_overview.htm&type=5), et [Grant Permissions on Custom Settings](https://help.salesforce.com/s/articleView?id=sf.cs_grant_permission.htm&type=5) dans l'aide de Salesforce.

## Configuration des sites Tableau Cloud pour l’IA

Pour profiter pleinement de l’IA générative dans Tableau, vous devez apporter des modifications de configuration dans Salesforce et sur votre site Tableau Cloud.Ce processus comporte plusieurs étapes et les procédures suivantes expliquent la démarche à suivre.Ces options sont disponibles pour les clients Tableau+.

Brièvement, la configuration comprend deux parties principales : la configuration de l’IA générative Einstein dans Salesforce, puis sa configuration sur votre site Tableau Cloud.

**Remarque** : Si vous avez déjà une instance de Salesforce avec Tableau+, vous devrez collaborer avec votre administrateur Salesforce pour assurer une bonne configuration de l’organisation Salesforce.Lorsque l’administrateur Salesforce a terminé la configuration de l’organisation Salesforce, il peut fournir un ensemble d’identifiants à l’administrateur Tableau. Ces identifiants doivent être ceux d’un utilisateur Salesforce disposant des autorisations requises.L’administrateur Tableau peut ensuite utiliser ces identifiants pour activer la connexion vers l’organisation Salesforce et permettre l’utilisation de l’IA dans Tableau.

Voici un aperçu de ces étapes, suivi d’instructions détaillées :

- Configuration de l’IA générative Einstein dans Salesforce :
    
    [Étape 1 : Activer votre organisation Salesforce](#GenAI_activate_SForg).
    
    [Étape 2 : Configurer un utilisateur Architecte Data Cloud](#setup_dc_permissions).
    
    [Étape 3 : Activer Data Cloud](#GenAI_enable_DC).
    
    [Étape 4 : Configurer votre organisation Salesforce](#configure_SF_org).

- [Configurer l’IA dans Tableau](#GenAI_config_Tab)

### Configuration de l’IA générative Einstein dans Salesforce

Pour configurer l’IA générative Einstein pour votre entreprise Salesforce, procédez comme suit.

#### Étape 1 : Activer votre organisation Salesforce

Une fois votre achat terminé, Salesforce vous enverra par courriel une invitation pour activer votre nouvelle organisation Salesforce si vous n’en possédez pas encore.Votre activation mettra en service l’organisation Salesforce qui vous été attribuée et finalisera la création d’un utilisateur Organisation Salesforce.

**Remarque** : Si vous avez fourni une organisation Salesforce existante, collaborez avec votre administrateur Salesforce pour activer Data Cloud et l’IA générative Einstein.Si votre organisation est configurée en tant que Data Cloud One Companion, vous devrez effectuer les étapes de configuration de l’IA générative dans l’organisation d’origine à laquelle elle est connectée.Pour plus d’informations, consultez le contenu [Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&type=5) dans l’aide de Salesforce.

#### Étape 2 : Configurer un utilisateur Architecte Data Cloud

Pour activer Data Cloud, vous devez disposer de l’ensemble d’autorisations Architecte Data Cloud.Si Configuration de Data Cloud n’apparaît pas dans votre menu de configuration, suivez les étapes de cette section.Sinon, passez à la section suivante pour activer Data Cloud.

Pour plus d’informations sur les ensembles d’autorisations Data Cloud, consultez [Ensembles d’autorisations standard Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5) dans l’aide de Salesforce.

![Le menu de configuration de Salesforce.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_data_cloud_setup2.png)

##### Ajouter l’ensemble d’autorisations Architecte Data Cloud à un utilisateur

1. Dans le coin supérieur droit, sélectionnez l’icône Configuration![Icône d’engrenage Configuration de Salesforce](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_icon_19x20.png).
2. Sélectionnez Configuration dans le menu déroulant.
    
    ![L’option du menu de configuration de Salesforce.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_data_cloud_setup3.png)
3. Dans la zone Recherche rapide, saisissez Utilisateurs, puis sélectionnez **Utilisateurs** dans les résultats.
    
    ![Le menu de configuration des utilisateurs](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_users.png)
4. Sur la page Utilisateurs, sélectionnez l’utilisateur qui doit disposer des autorisations Data Cloud.Sélectionnez Nom d’utilisateur, Alias ou Nom d’utilisateur pour ouvrir et modifier le profil d’utilisateur.
    
    ![Page de la liste des utilisateurs administrateurs dans Salesforce.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_user_list.png)
5. Pour afficher les ensembles d’autorisations attribués à l’utilisateur, sur la page Profil d’utilisateur, survolez le champ Attributions d’ensembles d’autorisations, puis sélectionnez Modifier les attributions.Si l’utilisateur dispose déjà de l’ensemble d’autorisations Architecte Data Cloud ou Administrateur marketing Data Cloud, cela apparaîtra dans les 5 premiers ensembles d’autorisations.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_user_permissions.png)
6. Sur la page Ensembles d’autorisations, sélectionnez l’autorisation Architecte Data Cloud dans le champ Ensembles d’autorisations disponibles, puis sélectionnez la flèche Ajouter pour l’ajouter aux Ensembles d’autorisations activés.Sélectionnez ensuite Enregistrer.
    
    ![La page Ensembles d’autorisations dans Salesforce.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_add_permissions.png)

Vous devriez maintenant voir Configuration de Data Cloud dans le menu Configuration.

![Menu de configuration de Salesforce avec l’option de menu Configuration de Data Cloud mise en surbrillance](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_data_cloud_setup.png)

#### Étape 3 : Activer Data Cloud

Activez Data Cloud dans votre organisation Salesforce mise en service.Les utilisateurs doivent disposer de l’autorisation Architecte Data Cloud pour activer Data Cloud.Pour plus d’informations sur la configuration de Data Cloud dans Salesforce, consultez [Configuration et activation de Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5) dans l’aide de Salesforce.

1. Connectez-vous à votre organisation Salesforce dans Salesforce.
2. Dans le coin supérieur droit, sélectionnez l’icône Configuration![Icône d’engrenage Configuration de Salesforce](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_icon.png).
3. Sélectionnez Configuration de Data Cloud dans le menu déroulant.Si cette option ne s’affiche pas, vos utilisateurs n’ont peut-être pas les autorisations Data Cloud configurées.Dans ce cas, suivez les étapes décrites dans la section [Étape 2 : Configurer un utilisateur Architecte Data Cloud](#setup_dc_permissions).
    
    ![Menu de configuration de Salesforce avec l’option de menu Configuration de Data Cloud mise en surbrillance](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_data_cloud_setup.png)
4. Dans le coin inférieur gauche de la page de configuration de Data Cloud, sélectionnez Prise en main pour lancer la mise en service de Data Cloud de votre organisation.Cette opération peut prendre quelques minutes.
    
    ![Page de configuration de Data Cloud dans l’organisation Salesforce.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_datacloud.png)

Le processus s’exécute automatiquement.Une fois terminée, votre page doit ressembler à la page ci-dessous.

![L’écran Bienvenue dans Data Cloud une fois la configuration initiale terminée.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_datacloud2.png)

#### Étape 4 : Configurer votre organisation Salesforce

Configurez votre entreprise Salesforce pour activer l’IA générative Einstein.La configuration de Data Cloud doit être terminée avant de pouvoir activer la couche de confiance Einstein, configurer le masquage des données et activer la collecte et le stockage des données de l’IA générative Einstein.

Vous devrez procéder comme suit :

- Activer l’IA générative Einstein pour synchroniser Einstein et Data Cloud et utiliser les fonctionnalités de l’IA générative.
- Configurer la couche de confiance Einstein et le masquage des données personnelles identifiables (DPI).
- (facultatif) Activez la collecte et le stockage des données Einstein pour stocker vos données d’audit et de commentaires de l’IA générative Einstein dans Data Cloud.

Pour plus d’informations, consultez [Installation de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5) dans l’aide de Salesforce.

##### Activer Einstein

1. Dans votre organisation Salesforce, si vous n’avez pas déjà accédé aux pages de configuration, sélectionnez l’icône de configuration![Icône d’engrenage Configuration de Salesforce](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_icon.png) dans le coin supérieur droit de la page.Sélectionnez ensuite Configuration dans le menu déroulant.
2. Dans la zone Recherche rapide de la configuration, tapez Configuration d’Einstein, puis sélectionnez Configuration d’Einstein dans les résultats.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_einstein.png)
3. Cliquez sur Activer Einstein.

![Boîte de dialogue Configuration d’Einstein avec des options pour activer l’IA générative Einstein, la confiance et l’audit](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_einstein_setup.png)

##### Activer la couche de confiance Einstein

La Couche de confiance Einstein identifie et masque les informations sensibles dans les invites avant de les envoyer au grand modèle de langage (LLM).La Couche de confiance Einstein utilise le masquage des données pour protéger les données sensibles, telles que les données personnelles identifiables (DPI), contre l’exposition à des GML externes.Réalisez cette étape pour renforcer la confiance dans votre IA générative et personnaliser les contrôles de confidentialité des données qui sont intégrés à l’expérience de l’utilisateur final.

**Remarque** : La configuration de Data Cloud doit être terminée avant de pouvoir activer la couche de confiance Einstein et configurer le masquage des données.

1. Dans la page de configuration d’Einstein, dans la section Configurer les paramètres de la couche de confiance Einstein, sélectionnez Accéder à la couche de confiance Einstein.
2. Sur la page Couche de confiance Einstein, activez le Masquage des données du grand modèle de langage et définissez les options de masquage des DPI pour votre organisation.
    
    ![Page de la couche de confiance Einstein et des paramètres de masquage des DPI.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_trust_pii.png)
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_trust_pii_2.png "Paramètres de masquage des DPI de la couche de confiance Einstein.")

##### Activer la collecte et le stockage des données de l’IA générative Einstein

Surveillez l’utilisation de l’IA générative dans votre organisation Salesforce et assurez-vous que cette utilisation est conforme à vos stratégies de sécurité, de confidentialité, de gouvernance de l’IA et à vos règlements en la matière.Cette fonctionnalité peut consommer des crédits Data Cloud.Pour plus d’informations, consultez [Utilisation de l’IA dans Tableau](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage.htm).

**Remarque** : La configuration de Data Cloud doit être terminée avant de pouvoir activer la collecte et le stockage des données de l’IA générative Einstein.

1. Dans la zone Recherche rapide de la configuration, tapez Audit d’Einstein, puis sélectionnez Configuration de l’audit, de l’analytique et du suivi d’Einstein dans les résultats.
    
    ![Zone de recherche rapide de la configuration de l’organisation Salesforce à la recherche de la page de commentaires d’Einstein.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_feedback.png)
2. Sur la page Configuration de l’audit, de l’analytique et du suivi d’Einstein, activez Audit et commentaires.Il peut s’écouler quelques heures avant que les données d’audit de l’IA générative Einstein soient disponibles dans Data Cloud.
    
    ![Page de commentaires d’Einstein dans l’organisation Salesforce.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_sf_setup_feedback2.png)

### Configurer l’IA dans Tableau

Activez la fonctionnalité d’IA générative pour des fonctionnalités spécifiques dans Tableau Cloud en procédant comme suit.Pour certaines fonctionnalités, vous pouvez choisir de l’activer pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site.Pour plus d’informations, consultez [Activer l’IA dans Tableau pour les utilisateurs d’un groupe](#AI_user_groups).

**Remarque :** Cette fonctionnalité utilise l’IA générative, qui repose sur la couche de confiance Einstein. Vos données restent sécurisées grâce à des contrôles de données et de la vie privée qui s’intègrent savamment à l’expérience utilisateur. Pour plus d’informations, consultez [Couche de confiance Einstein](https://help.tableau.com/current/tableau/fr-ca/tableau_gai_einstein_trust_layer.htm).

1. Connectez-vous à Tableau Cloud en tant qu’administrateur de site.
2. Sur le site où vous souhaitez activer les fonctionnalités de l’IA générative, sélectionnez Paramètres.
3. (Facultatif) Dans la section Paramètre d’IA par fonctionnalité, sélectionnez le menu Actions![Menu Actions.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_actions_menu_24x13.png), puis sélectionnez Activer à côté de Tableau Pulse : résume les connaissancess clés sur les métriques et Tableau Pulse : obtient de meilleures correspondances sémantiques sur les connaissances dans toutes les langues lors de l’interrogation.Ces fonctionnalités ne requièrent pas d’organisation Salesforce.
4. Connectez-vous à votre organisation Salesforce.
    
    - Sélectionnez Connexion à Salesforce.
    - Sur la page Connexion|Salesforce, entrez les identifiants utilisateur Salesforce de votre organisation Salesforce.
        
        - L’identifiant utilisateur Salesforce doit se voir attribuer l’autorisation Personnaliser le profil de l’application.Pour plus d'informations, voir [User capabilities with 'Customize Application' Profile permission](https://help.salesforce.com/s/articleView?id=000386451&type=1) dans l'aide de Salesforce.
        - L’IA générative Einstein doit être activée dans votre organisation Salesforce.
        
        ![Page de connexion Salesforce avec des champs pour le nom d’utilisateur et le mot de passe ainsi qu’un bouton de connexion bleu.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_login_sf.png)
    - Sur la page Autoriser l’accès, cliquez sur Autoriser.
    - Après avoir établi la connexion avec votre organisation Salesforce, vous pouvez également modifier, tester ou supprimer votre connexion si nécessaire.
        
        ![Paramètres de site de l’IA dans Tableau affichant la section Connexion.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_agent_cloud_connect.png)
5. Pour chaque fonctionnalité de l’IA dans Tableau que vous souhaitez activer, sélectionnez le menu Actions ![Menu Actions](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_actions_menu.png), puis sélectionnez Activer.Choisissez l’une des fonctionnalités suivantes :
    
    - Tableau Agent dans Pulse : découvrez des connaissances plus poussées grâce à l’analytique conversationnelle : permet aux utilisateurs d’explorer des groupes de métriques avec Tableau Agent dans Pulse.Tableau Agent dans Pulse utilise des algorithmes statistiques pour examiner des métriques groupées et mettre en évidence des connaissances pertinentes, intéressantes et qui méritent d’être approfondies.Pour plus d’informations sur cette fonctionnalité, consultez [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
        
        **Remarque :** La fonctionnalité « Q et R enrichies » (Découverte) s’appelle désormais Tableau Agent dans Pulse.Son fonctionnement reste inchangé.Seul le nom a changé.
    - Tableau Agent dans la création : Crée des visualisations ou effectue des tâches pour vous à l’aide d’une interface conversationnelle Permet aux utilisateurs de créer des visualisations ainsi que de créer et de comprendre des calculs avec l’aide de Tableau Agent dans la création Web Tableau Cloud et dans Tableau Desktop (version 2025.1 et versions ultérieures).Pour plus d’informations sur Tableau Agent, consultez [Explorer vos données avec Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein.htm).
    - Tableau Agent dans les tableaux de bord : fournit des résumés et des connaissances sur les tableaux de bord et permet aux utilisateurs de poser des questions sur leurs données en langage naturel : permet aux consommateurs de tableaux de bord d’obtenir rapidement une vue d’ensemble ou des connaissances sur leurs tableaux de bord, et d’interroger la source de données sous-jacente pour poser des questions sur leurs données.Les auteurs de tableaux de bord peuvent contrôler l’accès à ces fonctionnalités et configurer les feuilles de calcul et les connaissances à inclure.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard_narratives_overview.htm).
        
        **Remarque** : Tableau Agent dans les tableaux de bord exige que les utilisateurs disposent des autorisations Accès à l’IA et Requête de données complètes pour tous les classeurs dans lesquels ils souhaitent utiliser Tableau Agent.L’autorisation Requête de données complètes garantit que l’agent a accès aux données sous-jacentes nécessaires à son fonctionnement.En tant qu’administrateur, vous pouvez également configurer une option permettant aux utilisateurs de demander des autorisations d’accès directement dans Tableau Agent.Pour plus d’informations, consultez [Permettre aux utilisateurs de demander des autorisations d’accès à Tableau Agent dans les tableaux de bord](#request_permissions) et [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm#DashboardAgent).
    - Tableau Agent dans Tableau Prep : Suggère des étapes de nettoyage et de transformation de vos données Permet aux utilisateurs de nettoyer leurs données, de créer des champs calculés et de créer des flux avec l’aide de Tableau Agent.Cette fonctionnalité est disponible dans la création Web Tableau Prep dans Tableau Cloud et dans Tableau Prep Builder (version 2025.2 et versions ultérieures).Pour plus d’informations sur Tableau Agent dans Tableau Prep, consultez [Générer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-ca/prep_einstein.htm).
    - Tableau Agent dans Tableau Catalog : Rédige des descriptions de ressources Permet aux utilisateurs de générer automatiquement des descriptions pour les sources de données, les classeurs et les tables.Pour plus d’informations sur l’IA générative dans Tableau Catalog, consultez [Gérer le contenu Web](https://help.tableau.com/current/pro/desktop/fr-ca/qs_content_page.htm).
    - Tableau Knowledge : Gérer et optimiser les connaissances métier pour améliorer la précision de l’agent d’IA Utiliser Tableau Knowledge pour créer des graphiques de connaissances connectés qui combinent le contenu fiable de Tableau Cloud (classeurs, sources de données, feuilles) avec le contexte organisationnel et les préférences métier.Pour plus d’informations, consultez À propos de Tableau Knowledge.
        
        ![Section Paramètres de site de l’IA dans Tableau affichant la liste des fonctionnalités d’IA disponibles.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_agent_264.1.png)

#### Activer l’IA dans Tableau pour les utilisateurs d’un groupe

Vous pouvez activer les fonctionnalités de l’IA dans Tableau pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site.Cette option est actuellement disponible pour Tableau Agent dans Pulse (certaines fonctionnalités), Tableau Agent dans la création et des fonctionnalités de Tableau Agent dans Tableau Prep.Pour savoir comment créer un groupe d’utilisateurs pour ces fonctionnalités de l’IA dans Tableau, consultez [Créer un groupe et lui ajouter des utilisateurs](https://help.tableau.com/current/online/fr-ca/to_add_users_groups.htm).

1. Sous IA dans Tableau, sélectionnez le menu Actions![Menu Actions.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_actions_menu_24x13.png)de la fonctionnalité où vous souhaitez définir l’accès au groupe.
2. Si la fonctionnalité n’est pas activée, sélectionnez Activer.
3. Sélectionnez à nouveau le menu Actions![Menu Actions.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_actions_menu_24x13.png), puis cliquez sur Sélectionner un groupe d’utilisateurs.
    
    ![Sélectionnez le menu Actions du groupe d’utilisateurs.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_actions_group_menu.png)
4. Dans la boîte de dialogue Sélectionner un groupe d’utilisateurs, sélectionnez un seul groupe d’utilisateurs, puis cliquez sur Appliquer.Seuls les utilisateurs de ce groupe d’utilisateurs pourront accéder à la zone de fonctionnalités sélectionnée sous Tableau Agent.Tous les autres utilisateurs pourront éventuellement cliquer sur l’icône Tableau Agent, mais recevront une erreur d’autorisation.
    
    ![Boîte de dialogue Sélectionner un groupe d’utilisateurs.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_select_user_groups.png)
5. Cliquez sur Enregistrer en haut de la page pour enregistrer vos paramètres de site.

#### Permettre aux utilisateurs de demander des autorisations d’accès à Tableau Agent dans les tableaux de bord

Pour utiliser Tableau Agent dans les tableaux de bord, les utilisateurs doivent disposer des autorisations Accès par IA et Requête de données complètes accordées sur le classeur.Les utilisateurs qui ouvrent Tableau Agent sans ces autorisations peuvent, si vous le permettez, les demander directement depuis la vue du tableau de bord.Une fois activée, l’option Demande d’accès sera visible par l’utilisateur lorsqu’il ouvrira Tableau Agent dans un tableau de bord.Un courriel de demande d’accès sera envoyé au propriétaire du contenu ou du projet, qui peut alors lui accorder les autorisations nécessaires.

1. Connectez-vous à votre site Tableau Cloud en tant qu’administrateur de site.
2. Dans le volet de navigation, cliquez sur Paramètres.
3. Dans l’onglet Général, faites défiler jusqu’à la section Demande d’accès aux fonctionnalités d’IA.
4. Cochez la case Permettre aux utilisateurs de demander des autorisations Accès par l’IA et Requête de données complètes.
    
    ![Boîte de dialogue Paramètres du site pour activer l’option « Demande d’accès aux fonctionnalités d’IA ».](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_dashboard_site_settings_request_access.png)
5. Cliquez sur Enregistrer en haut ou en bas de la page Paramètres.

## Activer l’IA dans Tableau avec une version d’évaluation du nouveau site Tableau Cloud

Vous pouvez tester l’IA dans Tableau sur un nouveau site Tableau en vous inscrivant à un essai gratuit de Tableau Cloud.Pour démarrer votre essai, [remplissez le formulaire de connexion](https://www.tableau.com/fr-ca/products/trial) ou contactez votre responsable de compte.Une fois connecté, vous aurez accès à votre nouveau site Tableau Cloud.

En tant qu’utilisateur de la version d’évaluation, la majeure partie de la configuration est effectuée pour vous.Si les requêtes sont gratuites dans la version d’évaluation, des limites peuvent s’appliquer au nombre de requêtes que vous pouvez effectuer par heure.

La version d’évaluation du nouveau site Tableau Cloud comprend les fonctionnalités suivantes de l’IA dans Tableau.

- Tableau Agent dans Pulse.Les résumés des connaissances Tableau Pulse et la correspondance sémantique de Tableau Pulse lors de l’interrogation ne requièrent pas Tableau+. Vous n’avez donc pas besoin d’un site d’essai pour activer ces fonctionnalités.
- Fonctionnalités de Tableau Agent dans la création Web, Tableau Desktop (version 2025.1 et versions ultérieures) et Tableau Prep Builder (version 2025.2 et versions ultérieures).
- Tableau Agent dans les tableaux de bord.

Les fonctionnalités et options suivantes ne sont pas disponibles lors de l’utilisation de la version d’évaluation :

- Tableau Agent dans Tableau Catalog
- Tableau Knowledge
- Affichage de données personnalisé
- Piste d’audit dans Data 360

> [!TIP]
> 
> **Conseil :** Vous ne pouvez pas ajouter une version d’évaluation de toutes les fonctionnalités de l’IA dans un site Tableau existant.Toutefois, vous pouvez essayer Tableau Agent dans Pulse sur un site existant.Pour plus d’informations, consultez [Essayer Tableau Agent sur un site existant](#Try-AI-Discover).

Pour commencer à utiliser l’IA dans Tableau, procédez comme suit :

1. Connectez-vous au site Tableau Cloud de votre version d’évaluation en tant qu’administrateur de site.
2. Sélectionnez Paramètres.
3. Dans la section IA dans Tableau, Paramètres d’IA par fonctionnalité, sélectionnez le menu Actions![Menu Actions](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_actions_menu.png), puis sélectionnez Activer.
    
    **Remarque** : Pour certaines fonctionnalités, vous pouvez choisir de l’activer pour un seul groupe d’utilisateurs ou pour tous les utilisateurs de votre site.Pour plus d’informations, consultez [Activer l’IA dans Tableau pour les utilisateurs d’un groupe](#AI_user_groups).
    
    ![La page des paramètres de site de l’IA dans Tableau, où vous pouvez activer les fonctionnalités d’IA pour votre site d’essai.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_admin_trials_264.1.png)
4. Choisissez l’une des fonctionnalités suivantes :
    
    - Résume des connaissances Tableau Pulse : Résume les connaissances clés sur les métriques que suivent les utilisateurs Permet aux utilisateurs de consulter les résumés personnalisés de leurs connaissances et d’avoir un aperçu rapide des modifications importantes apportées à leurs métriques.Pour plus d’informations sur l’IA générative dans Tableau Pulse, consultez [IA dans Tableau pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#tableau-ai-in-tableau-pulse).
    - Correspondance sémantique Tableau Pulse : Obtient de meilleures correspondances sur les connaissances dans n’importe quelle langue avec « Demander Q et R » Permet aux utilisateurs d’optimiser les résultats sémantiques lorsqu’ils utilisent la fonctionnalité « Demander Q et R » pour explorer une métrique, indépendamment de la langue.Pour plus d’informations sur cette fonctionnalité, consultez [Activer de meilleures correspondances sémantiques pour la fonctionnalité « Demander Q et R » dans Tableau](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#turn-on-better-semantic-matches-for-ask-qa-in-tableau).
    - Tableau Agent dans Pulse : Découvrez des connaissances plus poussées grâce à l’analytique conversationnelle Permet aux utilisateurs d’explorer des groupes de métriques à l’aide de Tableau Agent dans Pulse et de mettre en évidence des connaissances pertinentes, intéressantes et qui méritent d’être étudiées.Pour plus d’informations sur cette fonctionnalité, consultez [Activer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm#turn-on-enhanced-qa-discover-in-tableau).
    - Tableau Agent dans la création : Crée des visualisations ou effectue des tâches pour vous à l’aide d’une interface utilisateur conversationnelle Permet aux utilisateurs de créer des visualisations et de créer et comprendre les calculs à l’aide de Tableau Agent.Pour plus d’informations sur Tableau Agent dans la création Web dans Tableau Cloud, consultez [Explorer vos données avec Tableau Agent](https://help.tableau.com/current/online/fr-ca/web_author_einstein.htm).
    - Tableau Agent dans les tableaux de bord : fournit des résumés et des connaissances sur les tableaux de bord et permet aux utilisateurs de poser des questions sur leurs données en langage naturel : permet aux consommateurs de tableaux de bord d’obtenir rapidement une vue d’ensemble ou des connaissances sur leurs tableaux de bord, et d’interroger la source de données sous-jacente pour poser des questions sur leurs données.Les auteurs de tableaux de bord peuvent contrôler l’accès à ces fonctionnalités et configurer les feuilles de calcul et les connaissances à inclure.Pour plus d’informations, consultez [Tableau Agent dans les tableaux de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboard_narratives_overview.htm).Vous devez tout d’abord choisir d’activer cette fonctionnalité.
        
        **Remarque** : Tableau Agent dans les tableaux de bord exige que les utilisateurs disposent des autorisations Accès à l’IA et Requête de données complètes pour tous les classeurs dans lesquels ils souhaitent utiliser Tableau Agent.L’autorisation Requête de données complètes garantit que l’agent a accès aux données sous-jacentes nécessaires à son fonctionnement.Pour plus d’informations, consultez [Autorisations](https://help.tableau.com/current/online/fr-ca/permissions.htm#DashboardAgent).
    - Tableau Agent dans Tableau Prep : Suggère des étapes de nettoyage et de transformation de vos données Permet aux utilisateurs d’utiliser Tableau Agent pour faciliter le nettoyage de leurs données, la création de champs calculés et la génération de flux.Cette fonctionnalité est disponible dans la création Web Tableau Prep dans Tableau Cloud et dans Tableau Prep Builder (version 2025.2 et versions ultérieures).Pour plus d’informations sur Tableau Agent dans Tableau Prep, consultez [Générer des flux Tableau Prep avec Tableau Agent](https://help.tableau.com/current/prep/fr-ca/prep_einstein.htm).
5. Accédez à un classeur Tableau, à un tableau de bord ou à un flux Tableau Prep et sélectionnez l’icône Tableau Agent ![Icône de Tableau Agent.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_desktop_agent_icon.png) pour ouvrir le volet Tableau Agent et saisir votre demande.Dans Tableau Prep Builder, les utilisateurs doivent être connectés au site Cloud et activer l’IA dans Tableau pour afficher l’icône.

**Important** : Pour utiliser l’IA dans Tableau sur votre site de production après l’expiration de votre période d’essai, vous devrez acheter Tableau Cloud+ ou Tableau+, vous connecter à une organisation Salesforce dotée de l’IA générative Einstein et suivre les étapes de configuration décrites ci-dessus dans cette rubrique.

## Essayer Tableau Agent sur un site existant

Vous pouvez essayer Tableau Agent dans Pulse sur votre site Tableau existant avec le paramètre de site Essayer l’IA.Cette évaluation gratuite dure 60 jours et ne concerne que Tableau Agent dans Pulse.Pour en savoir plus, consultez [Essayer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/tableau_gai_trial.htm).Tableau Agent dans Pulse était anciennement connu sous le nom de « Q et R enrichies (Découverte) ».

> [!TIP]
> 
> **Astuce :** Tester l’IA pour les sites Tableau existants ne donne pas accès à Tableau Agent pour la création Web ou les tableaux de bord.Pour tester d’autres fonctionnalités de l’IA dans Tableau, vous devez vous inscrire à une version d’évaluation du nouveau site Tableau Cloud.Pour plus d’informations, consultez [Activer l’IA dans Tableau avec une version d’évaluation du nouveau site Tableau Cloud](#GenAI_trial).

Si vous n’avez pas Tableau+, mais vous disposez d’un site Tableau Cloud existant, vous pouvez essayer Tableau Agent avec le paramètre de site Essayer l’IA.

Vous pouvez tester les fonctionnalités suivantes de l’IA dans Tableau :

- Tableau Agent dans Pulse
- Tableau Agent dans Tableau Prep (version 2026.3.1 et versions ultérieures)

Cet essai gratuit dure 60 jours et ne concerne que ces fonctionnalités de Tableau Agent.Tableau Agent dans Pulse était anciennement connu sous le nom de « Q et R enrichies (Découverte) ».Pour en savoir plus, consultez [Essayer Tableau Agent dans Pulse](https://help.tableau.com/current/online/fr-ca/tableau_gai_trial.htm).Pour plus d’informations sur Tableau Agent dans Tableau Prep, consultez [Essayer gratuitement Tableau Agent dans Prep](https://help.tableau.com/current/prep/fr-ca/prep_einstein.htm#try-tableau-agent-in-prep-for-free).

### Démarrer votre version d’évaluation

**Remarque** : Avant de démarrer la version d’évaluation de Tableau Pulse, assurez-vous qu’elle est déjà configurée sur votre site.Pour savoir comment activer Tableau Pulse, consultez [Configurer votre site pour Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_set_up.htm).

Une fois démarrée, la version d’évaluation ne pourra pas être mise en pause.Le démarrage de la version d’évaluation active automatiquement Tableau Agent dans Pulse et Tableau Agent dans Tableau Prep pour votre site.Vous pouvez désactiver différentes fonctionnalités après le démarrage de la version d’évaluation.La version d’évaluation continuera de fonctionner jusqu’au bout des 60 jours prévus.

1. Dans le volet de navigation de Tableau Cloud, sélectionnez Paramètres.
2. Sous IA dans Tableau > Essayer l’IA, sélectionnez Démarrer gratuitement la version d’évaluation.
3. En haut de la page Paramètres, cliquez sur Enregistrer.
    
    ![Paramètre de site de l’IA dans Tableau pour essayer l’IA gratuitement.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_admin_try_AI.png "tab_gai_admin")

Aucune autre configuration n’est requise pour la version d’évaluation.L’IA dans Tableau est optimisée par l’IA générative Einstein dans Salesforce, mais vous n’avez pas besoin de connecter votre site Tableau à Salesforce pendant la durée de la version d’évaluation.La version d’évaluation se connecte automatiquement à une organisation Salesforce partagée.

### Limiter la version d’évaluation à des utilisateurs spécifiques

Par défaut, tous les utilisateurs de votre site ont accès à Tableau Agent dans Tableau Pulse et Tableau Prep.Si vous souhaitez que seul un sous-ensemble de vos utilisateurs puisse essayer Tableau Agent dans Tableau Prep, vous pouvez limiter l’accès à des groupes d’utilisateurs spécifiques.

1. Dans le volet de navigation de Tableau Cloud, sélectionnez Paramètres.
2. Sous IA dans Tableau > Paramètres d’IA par fonctionnalité, sélectionnez le menu Actions (...) pour votre fonctionnalité.
3. Sélectionnez Accès des utilisateurs.
4. Sélectionnez les groupes d’utilisateurs auxquels limiter l’accès, puis cliquez sur Appliquer.
    
    ![Boîte de dialogue Sélectionner un groupe d’utilisateurs.](/tableau/current/fr-ca/online/fr-ca/Img/tab_gai_site_setting_select_user_groups.png)
5. En haut de la page Paramètres, cliquez sur **Enregistrer**.