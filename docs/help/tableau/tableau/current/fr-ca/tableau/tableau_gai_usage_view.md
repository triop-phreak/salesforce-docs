---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9f67ddc4250c36c4eeb8833dc3176bc650dfcb66d8506baaae10fc247dbb98d
title: Afficher la consommation de crédits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/fr-ca/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7ab01818e0ea5cc5a39eca87ea74499f82591ec63a49a49e290a851e0689a3b
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Afficher la consommation de crédits

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Remarque** : Depuis octobre 2025, l’IA dans Tableau ne consomme plus de crédits Einstein Request pour son utilisation de l’IA. D’autres services, comme les services Data 360, peuvent néanmoins consommer d’autres types de crédits. Pour plus d’informations, consultez la [FAQ sur les mises à jour des fiches de tarification des requêtes Einstein et des crédits Flex](https://help.salesforce.com/s/articleView?id=005197697&type=1).

Si vous utilisez les fonctionnalités de l’IA générative dans Tableau, elles peuvent consommer des crédits Data 360 si la fonctionnalité de collecte et de stockage des données Einstein (également appelée piste d’audit) est utilisée. Pour plus d’informations sur cette fonctionnalité, consultez [Données d’audit et de commentaires de l’IA générative](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) dans l’aide de Salesforce.

Pour vous aider à surveiller votre utilisation, vous pouvez utiliser les options suivantes :

**Dans Salesforce Data 360** :

- Utilisez le portefeuille numérique pour afficher le nombre total de crédits Data 360 consommés et le nombre de requêtes restantes.
    
    **Remarque** : Votre portefeuille numérique peut afficher un solde pour les requêtes Einstein. Cependant, les requêtes Einstein ne seront plus consommées par les fonctionnalités de l’IA dans Tableau à partir du 06 octobre 2025.
- Consultez les tableaux de bord prédéfinis pour afficher le nombre d’utilisateurs, le nombre de requêtes, l’utilisation hebdomadaire des jetons et les commentaires des utilisateurs par domaine de fonctionnalité.

**Dans Tableau** :

- Connectez-vous à Data 360 et créez des visualisations à l’aide des données des tables du portefeuille numérique. Pour plus d’informations sur la façon de se connecter aux tables de données du portefeuille numérique dans Tableau, consultez [Interroger les données du portefeuille numérique dans Tableau](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5) dans l’aide de Salesforce.

## Afficher la consommation de crédits avec le portefeuille numérique

Le portefeuille numérique est un outil de gestion de compte gratuit proposé dans Data 360 pour votre organisation Salesforce. Il fournit des données et des outils en temps quasi réel pour vous aider à gérer l’usage de votre consommation. Sur la page d’accueil du portefeuille numérique, vous pouvez voir un résumé du nombre de crédits consommés et du nombre restant. Vous pouvez également accéder aux détails pour afficher une ventilation de l’utilisation par type, par jour et par heure. Pour plus d’informations sur le portefeuille numérique, consultez [À propos du portefeuille numérique](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5) dans l’aide de Salesforce.

![La page du résumé du portefeuille numérique dans Salesforce Data Cloud.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_digital_wallet_summary.png)

### Autorisations

Pour accéder au portefeuille numérique dans votre organisation Salesforce, vous devez disposer de l’autorisation Afficher la consommation. Si votre profil d’utilisateur est Administrateur système, cette autorisation est activée par défaut et vous pouvez accéder aux Cartes de consommation du portefeuille numérique pour voir l’usage de votre consommation.

En tant qu’administrateur système, vous pouvez ajouter l’autorisation Afficher la consommation à un ensemble d’autorisations personnalisées. Cet ensemble d’autorisations peut ensuite être appliqué à différents profils et différents utilisateurs. Pour en savoir plus sur les autorisations personnalisées, consultez [Autorisations personnalisées](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5) dans l’aide de Salesforce.

Vous pouvez également ajouter l’autorisation Afficher la consommation à un Profil d’utilisateur pour donner accès à tous les utilisateurs ayant ce type de profil. Pour plus d’informations sur les autorisations du portefeuille numérique, consultez [Autorisations du portefeuille numérique](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5) dans l’aide de Salesforce.

Pour activer cette autorisation pour un profil d’utilisateur, procédez comme suit :

1. Dans votre organisation Salesforce, en haut à droite, sélectionnez l’icône Configuration![Icône d’engrenage Configuration de Salesforce](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_setup_icon_19x20.png).
2. Sélectionnez Configuration dans le menu déroulant.
    
    ![L’option du menu de configuration de Salesforce.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_data_cloud_setup3.png)
3. Dans la zone Recherche rapide, saisissez Utilisateurs, puis sélectionnez **Profils** dans les résultats.
    
    ![Menu Utilisateurs de la configuration Salesforce affichant l’option Profils.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_setup_user_profile_menu.png)
4. Sur la page Profils, sélectionnez le Nom du profil du type d’utilisateur qui devrait disposer de l’autorisation Afficher la consommation. Cliquez sur le Nom du profil pour ouvrir et modifier les autorisations pour tous les utilisateurs utilisant ce profil.
    
    ![Page Profils d’utilisateur de Salesforce.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_setup_profiles.png)
5. Sur la page Profils de l’utilisateur, faites défiler jusqu’à la section Système, puis sélectionnez Autorisations du système.
    
    ![Page des paramètres de profils d’utilisateur de Salesforce.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_setup_sys_permissions.png)
6. Sur la page Autorisations du système, cliquez sur Modifier.
    
    ![Option de modification des autorisations du système Salesforce.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. Faites défiler jusqu’à l’autorisation Afficher la consommation et cochez la case Activé. Cliquez ensuite sur Enregistrer.
    
    ![Page de profils d’utilisateur de Salesforce avec l’autorisation du système « Afficher la consommation » activée.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_set_user_permission_dw.png)

### Afficher le portefeuille numérique

Vous pouvez accéder au portefeuille numérique dans votre organisation Salesforce via les Cartes de consommation figurant dans le lanceur d’applications. Pour plus d’informations sur l’accès au portefeuille numérique, consultez [Accéder au portefeuille numérique](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5) dans l’aide de Salesforce.

1. Dans votre organisation Salesforce, en haut à droite, cliquez sur le lanceur d’applications.
2. Saisissez les Cartes de consommation dans la zone de recherche, puis sélectionnez-les dans les résultats.
    
    ![Lanceur d’applications de Salesforce affichant les cartes de consommation dans la zone de recherche.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_view_dw.png)

## Surveiller l’usage de votre consommation avec des tableaux de bord prédéfinis

Utilisez le tableau de bord d’audit et de commentaires de l’IA générative Einstein pour surveiller l’utilisation des fonctionnalités de l’IA générative de Tableau. Vous pouvez afficher et analyser le nombre de requêtes hebdomadaires, l’engagement des utilisateurs, les commentaires des utilisateurs et la consommation de jetons.

Pour accéder à ce tableau de bord et l’utiliser, vous devez d’abord activer la Collecte et le stockage des données de l’IA générative Einstein dans votre organisation Salesforce. Pour plus d’informations sur la façon d’activer la collecte et le stockage des données de l’IA générative Einstein dans votre organisation Salesforce, consultez [Configurer votre organisation Salesforce](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#configure-your-salesforce-org) et [Activer la collecte et le stockage des données de l’IA générative Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm&type=5) dans l’aide de Salesforce.

**Remarque** : Si aucun résultat ne s’affiche dans votre tableau de bord, vérifiez les paramètres du site IA dans Tableau et assurez-vous que vous êtes connecté à votre organisation Salesforce et que vous avez activé l’IA dans Tableau pour la création Web dans Tableau Cloud, pour Tableau Prep ou pour Tableau Catalog. Consultez [Configurer l’IA dans Tableau](https://help.tableau.com/current/online/fr-ca/setup_tabAI_site_setting.htm#configure-tableau-ai). Les résultats devraient apparaître au bout de 24 heures.

![Tableau de bord d’audit et de commentaires de l’IA générative Einstein.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Pour afficher le tableau de bord d’audit et de commentaires dans Data 360, procédez comme suit :

1. Dans votre organisation Salesforce, cliquez sur Lanceur d’applications, et dans le champ de recherche, entrez Data Cloud.
    
    ![Menu du lanceur d’applications dans Salesforce affichant la liste des applications.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_data_cloud.png)
2. Dans Data 360, en haut à droite, sélectionnez le menu déroulant, puis sélectionnez Tableaux de bord dans la liste.
    
    ![Menu Plus de Salesforce Data Cloud.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_data_cloud_more_menu.png)
3. Dans les tableaux de bord, dans le volet de gauche, sous DOSSIERS, cliquez sur Tous les dossiers.
    
    - Dans la zone de recherche, tapez Einstein.
    - Cliquez sur Audit et commentaires de l’IA générative Einstein
        
        ![Dossier Tous les tableaux de bord de l’organisation Salesforce affichant les dossiers des tableaux de bord de l’IA générative Einstein.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_dashboards_all_folders.png)
4. Dans le dossier Audit et commentaires de l’IA générative Einstein, cliquez sur Données d’audit et de commentaires de l’IA générative Einstein
    
    ![Lien vers le tableau de bord d’audit et de commentaires de l’IA générative Einstein.](/tableau/current/fr-ca/tableau/fr-ca/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

Le tableau de bord s’ouvre et est ajouté à votre liste Récent.