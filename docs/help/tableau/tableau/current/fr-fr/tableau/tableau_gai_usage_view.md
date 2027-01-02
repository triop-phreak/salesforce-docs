---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb7112fc53cafeac31add5af2460324d03188f2f9b9b421a613d28677b4f2720
title: Afficher la consommation de crédits
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/fr-fr/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 868020de71fea5b096182a2b933acd96a0716abf990f4f8d23de687597f4961f
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Afficher la consommation de crédits

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Remarque** : à compter d’octobre 2025, la fonctionnalité IA dans Tableau ne consomme plus de crédits Requêtes Einstein pour l’utilisation de l’IA. D’autres services, tels que les services Data 360, peuvent, quant à eux, continuer à consommer d’autres types de crédits. Pour plus d’informations, consultez la [FAQ sur les mises à jour de la grille tarifaire des requêtes Einstein et des crédits flexibles](https://help.salesforce.com/s/articleView?id=005197697&type=1).

L’utilisation des fonctionnalités de l’IA générative dans Tableau peut consommer des crédits Data 360 si vous recourez à la fonctionnalité Collecte et stockage des données Einstein (également appelée Piste d’audit). Pour plus d’informations sur cette fonctionnalité, consultez [Données d’audit et de commentaires sur l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) dans l’aide de Salesforce.

Les options ci-après sont disponibles pour vous aider à suivre votre utilisation :

**Dans Salesforce Data 360** :

- Utilisez le portefeuille numérique pour afficher le nombre total de crédits Data 360 consommés et le nombre de requêtes restantes.
    
    **Remarque** : il se peut qu’un solde de requêtes Einstein apparaisse dans votre portefeuille numérique. Toutefois, les requêtes Einstein ne seront plus utilisées par l’IA dans les fonctionnalités Tableau à compter du 6 octobre 2025.
- Consultez les tableaux de bord prédéfinis pour voir le nombre d’utilisateurs, le nombre de requêtes, l’utilisation hebdomadaire des jetons et le feedback des utilisateurs par domaine de fonctionnalité.

**Dans Tableau** :

- Connectez-vous à Data 360 et créez des visualisations avec les données des tables du portefeuille numérique. Pour savoir comment vous connecter aux tables de données du portefeuille numérique dans Tableau, consultez [Interrogation des données de portefeuille numérique dans Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5) dans l’aide de Salesforce.

## Afficher la consommation de crédits avec le portefeuille numérique

Le portefeuille numérique est un outil de gestion de compte gratuit proposé dans Data 360 pour votre organisation Salesforce. Il fournit des outils et des données quasiment en temps réel pour vous aider à gérer votre consommation. Dans la page d’accueil du portefeuille numérique, vous pouvez voir un résumé du nombre de crédits consommés et le nombre restant. Vous pouvez également accéder aux détails pour connaître la répartition de l’utilisation par type, par jour et par heure. Pour plus d’informations sur le portefeuille numérique, consultez [À propos du portefeuille numérique](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5) dans l’aide de Salesforce.

![La page récapitulative du portefeuille numérique dans Salesforce Data Cloud.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_digital_wallet_summary.png)

### Autorisations

Pour accéder au portefeuille numérique dans votre organisation Salesforce, vous devez disposer de l’autorisation View Consumption (Afficher la consommation). Si votre profil utilisateur est Administrateur système, cette autorisation est activée par défaut et vous pouvez accéder à la Carte de consommation du portefeuille numérique pour afficher votre consommation de crédits.

En tant qu’administrateur système, vous pouvez ajouter l’autorisation View Consumption (Afficher la consommation) à un ensemble d’autorisations personnalisé. Cet ensemble d’autorisations peut ensuite être appliqué à différents profils et utilisateurs individuels. Pour en savoir plus sur les autorisations personnalisées, consultez [Autorisations personnalisées](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5) dans l’aide de Salesforce.

Vous pouvez également ajouter l’autorisation Afficher la consommation à un Profil d’utilisateur pour donner accès à tous les utilisateurs ayant ce type de profil. Pour plus d’informations sur les autorisations du portefeuille numérique, consultez [Autorisations du portefeuille numérique](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) dans l’aide de Salesforce.

Pour activer cette autorisation pour un profil d’utilisateur, procédez comme suit :

1. Dans votre organisation Salesforce, en haut à droite, sélectionnez l’icône Setup (Configuration) ![Icône d’engrenage Configuration de Salesforce](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_setup_icon_19x20.png).
2. Sélectionnez Setup (Configuration) dans le menu déroulant.
    
    ![L’option du menu de configuration de Salesforce.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_data_cloud_setup3.png)
3. Dans la zone de recherche rapide, saisissez Users (Utilisateurs), puis sélectionnez **Profiles** (Profils) dans les résultats.
    
    ![Menu Utilisateurs de configuration Salesforce affichant l’option Profils.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_setup_user_profile_menu.png)
4. Dans la page Profiles (Profils), sélectionnez Profile Name du type d’utilisateur auquel attribuer des autorisations View Consumption (Afficher la consommation). Cliquez sur Profile Name (Nom du profil) pour ouvrir et modifier les autorisations de tous les utilisateurs ayant ce profil.
    
    ![Page Profils utilisateur Salesforce.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_setup_profiles.png)
5. Dans la page Profiles (Profils) de l’utilisateur, faites défiler jusqu’à la section System (Système), puis sélectionnez System Permissions (Autorisations système).
    
    ![Page de paramètres des profils utilisateur Salesforce.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_setup_sys_permissions.png)
6. Dans la page System Permissions (Autorisations système), cliquez sur Edit (Modifier).
    
    ![Option de modification des autorisations système Salesforce.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. Faites défiler jusqu’à l’autorisation View Consumption (Afficher la consommation) et cochez la case Enabled (Activé). Cliquez ensuite sur Enregistrer.
    
    ![Page de profils d’utilisateur Salesforce avec l’autorisation système « Afficher la consommation » activée.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_set_user_permission_dw.png)

### Afficher le portefeuille numérique

Vous pouvez accéder au portefeuille numérique dans votre organisation Salesforce via les cartes de consommation dans le lanceur d’applications. Pour plus d’informations sur l’accès au portefeuille numérique, consultez [Accès au portefeuille numérique](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) dans l’aide de Salesforce.

1. Dans votre organisation Salesforce, en haut à droite, cliquez sur le Lanceur d’applications .
2. Saisissez Cartes de consommation dans la zone de recherche, puis sélectionnez l’option dans les résultats.
    
    ![Lanceur d’applications Salesforce affichant les cartes de consommation dans la zone de recherche.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_view_dw.png)

## Surveiller la consommation avec des tableaux de bord prédéfinis

Utilisez le tableau de bord Audit et feedback de l’IA générative Einstein pour surveiller l’utilisation des fonctionnalités d’IA générative de Tableau. Vous pouvez afficher et analyser le nombre de requêtes hebdomadaires, l’engagement des utilisateurs, le feedback des utilisateurs et la consommation de jetons.

Pour accéder à ce tableau de bord et l’utiliser, vous devez d’abord activer Collecte et stockage de données de lIA générative Einstein dans votre organisation Salesforce. Pour plus d’informations sur la façon d’activer la collecte et le stockage de données de l’IA générative Einstein dans votre organisation Salesforce, consultez [Configurer votre organisation Salesforce](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#configure-your-salesforce-org) et [Activer la collecte et le stockage des données de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) dans l’aide de Salesforce.

**Remarque** : si vous ne voyez aucun résultat dans votre de bord, recherchez le paramètre de site IA dans Tableau et assurez-vous que vous êtes connecté à votre organisation Salesforce et que vous avez activé l’IA dans Tableau pour la création Web Tableau Cloud, Tableau Prep ou Tableau Catalog. Consultez [Configurer l’IA dans Tableau](https://help.tableau.com/current/online/fr-fr/setup_tabAI_site_setting.htm#configure-tableau-ai). Les résultats devraient apparaître dans les 24 heures.

![Tableau de bord d’audit et de feedback de l’IA générative Einstein.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Pour afficher le tableau de bord d’audit et de commentaires dans Data 360, procédez comme suit :

1. Dans votre organisation Salesforce, cliquez sur App Launcher (Lanceur d’applications), puis, dans le champ de recherche, entrez Data Cloud.
    
    ![Le menu du Lanceur d’applications dans Salesforce affichant la liste des applications.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_data_cloud.png)
2. Dans Data 360, en haut à droite, sélectionnez le menu déroulant et sélectionnez Tableaux de bord dans la liste.
    
    ![Menu Plus de Salesforce Data Cloud.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_data_cloud_more_menu.png)
3. Dans Tableaux de bord, dans le volet de gauche, sous FOLDERS (DOSSIERS), cliquez All Folders ( Tous les dossiers).
    
    - Dans la zone de recherche, saisissez Einstein.
    - Cliquez sur Einstein Generative AI Audit & Feedback (Audit et feedback de l’IA générative Einstein)
        
        ![Dossier Tous les tableaux de bord de l’organisation Salesforce affichant les dossiers de tableau de bord de l’IA générative Einstein.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_dashboards_all_folders.png)
4. Dans le dossier Einstein Generative AI Audit & Feedback (Audit et feedback de l’IA générative Einstein) cliquez sur Einstein Generative AI Audit & Feedback (Audit et feedback de l’IA générative Einstein)
    
    ![Lien vers le tableau de bord d’audit et de feedback de l’IA générative Einstein.](/tableau/current/fr-fr/tableau/fr-fr/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

Le tableau de bord s’ouvrira et sera ajouté à votre liste Recent (Récents).