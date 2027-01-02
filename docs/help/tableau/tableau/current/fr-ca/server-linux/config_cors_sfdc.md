---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95b440be9ffbaaa522feabca3359e0b40883b3f3a4876ff5056109047354ad40
title: Configurer CORS dans Salesforce.com pour l’intégration d’Einstein Discover dans Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a1f5169dd10daebb7e73ceafc4c94bfd8e6461eaa09da850d238f5722b19be3
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Configurer CORS dans Salesforce.com pour l’intégration d’Einstein Discover dans Tableau Server

Dans la version 2021.1.0, il est désormais possible d’intégrer des prédictions d’Einstein Discovery dans les tableaux de bord Tableau. Vous pouvez le faire en utilisant une extension de tableau de bord Einstein Discovery. Comme condition préalable, il est nécessaire de configurer CORS (configuration du partage de ressources d’origine croisée) dans l’org Salesforce hébergeant Tableau CRM et incluant le modèle et les prédictions qui vont être utilisés.

Cette procédure explique comment un administrateur d’une organisation Salesforce.com peut effectuer cette configuration. Vous pouvez trouver plus d’informations sur CORS dans la documentation Salesforce, [Configure Salesforce CORS Allowlist](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Configurer CORS pour Einstein Discovery.

**Remarque :** cette procédure documente le processus dans Salesforce Lightning. Si vous utilisez l’interface traditionnelle, la navigation peut être différente, mais la configuration est la même.

1. Connectez-vous à votre compte développeur Salesforce.com, cliquez sur votre nom d’utilisateur dans le coin supérieur droit, puis sélectionnez Setup (Configurer).
    
    ![Une icône d’engrenage avec une infobulle indiquant Configuration.](/tableau/current/fr-ca/server-linux/fr-ca/Img/config_oauth_einstein_cxapp_setup.png)
2. Dans la colonne de navigation de gauche, recherchez « cors » et sélectionnez CORS.
    
    ![Champ de recherche avec CORS saisi comme terme à rechercher et le résultat de la recherche CORS affiché.](/tableau/current/fr-ca/server-linux/fr-ca/Img/config_cors_einstein_search.png)
3. Dans CORS, dans la section Allowed Origins List (Liste des origines autorisées), cliquez sur Nouveau.
    
    ![Volet de configuration CORS présentant la Liste des origines autorisées et un curseur survolant le bouton Nouveau.](/tableau/current/fr-ca/server-linux/fr-ca/Img/config_cors_einstein_new.png)
4. Dans CORS Allowed Origin List Edit (Modification de la liste des origines autorisées CORS), entrez l’URL de Tableau Server, en commençant par « https:// ».
    
    ![Volet de configuration CORS avec un modèle d’URL d’origine saisi et un curseur survolant le bouton Enregistrer.](/tableau/current/fr-ca/server-linux/fr-ca/Img/config_cors_einstein_allow_list.png)
    
    Pour plus d’informations sur le modèle d’URL, consultez la documentation destinée aux développeurs Salesforce : [https://developer.salesforce.com/docs/atlas.fr-ca.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.fr-ca.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Cliquez sur Enregistrer.