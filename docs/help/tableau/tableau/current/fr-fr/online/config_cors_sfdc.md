---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37644dfc71b55d590ac718ac605094e8bbc2f6b79a448418181b6da4b94a973b
title: Configurer CORS dans Salesforce.com pour intégrer Einstein Discover dans Tableau Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/online/fr-fr/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 314f2dab6ee9a0806a6b7743ec2add910a33d3e29caac3665e8cd3bf5882d129
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Configurer CORS dans Salesforce.com pour intégrer Einstein Discover dans Tableau Cloud

Dans la version 2021.1.0, il est désormais possible d’intégrer des prédictions d’Einstein Discovery dans les tableaux de bord Tableau. Vous pouvez le faire en utilisant une extension de tableau de bord Einstein Discovery. Comme condition préalable, il est nécessaire de configurer CORS (configuration du partage de ressources d’origine croisée) dans l’org Salesforce hébergeant Tableau CRM et incluant le modèle et les prédictions qui vont être utilisés.

Cette procédure explique comment un administrateur d’une organisation Salesforce.com peut effectuer cette configuration. Vous trouverez plus d’informations sur CORS dans la documentation Salesforce, [Configuration du partage de ressources d’origine croisée (CORS)](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Configurer CORS pour Einstein Discovery.

**Remarque :** cette procédure documente le processus dans Salesforce Lightning. Si vous utilisez l’interface traditionnelle, la navigation peut être différente, mais la configuration est la même.

1. Connectez-vous à votre compte développeur Salesforce.com, cliquez sur votre nom d’utilisateur dans le coin supérieur droit, puis sélectionnez Setup (Configurer).
    
    ![Une icône d’engrenage avec une infobulle indiquant « Setup ».](/tableau/current/fr-fr/online/fr-fr/Img/config_oauth_einstein_cxapp_setup.png)
2. Dans la colonne de navigation de gauche, recherchez « cors » et sélectionnez CORS.
    
    ![Champ de recherche avec saisie de CORS comme terme de recherche et affichage du résultat de la recherche CORS.](/tableau/current/fr-fr/online/fr-fr/Img/config_cors_einstein_search.png)
3. Dans CORS, dans la section Allowed Origins List (Liste des origines autorisées), cliquez sur Nouveau.
    
    ![Fenêtre de configuration CORS avec affichage de la liste des origines autorisées et un curseur survolant le bouton Nouveau.](/tableau/current/fr-fr/online/fr-fr/Img/config_cors_einstein_new.png)
4. Dans CORS Allowed Origin List Edit (Modification de la liste des origines autorisées CORS), entrez l’URL de Tableau Cloud, en commençant par « https:// ».
    
    ![Fenêtre de configuration CORS avec un modèle d’URL d’origine saisi et un curseur survolant le bouton Enregistrer.](/tableau/current/fr-fr/online/fr-fr/Img/config_cors_einstein_allow_list.png)
    
    Pour plus d’informations sur le modèle d’URL, consultez la documentation destinée aux développeurs Salesforce: [https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Cliquez sur Save (Enregistrer).