---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac038f5421493bdde786dd3269114dea52573d360bf21b1bbf0ce50d7670891c
title: Configurer SAML avec Salesforce
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/fr-ca/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e69e8c39fceb346d8d97fa518c986f77c8893db9c7569c9f33d8021c7bad708
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[Passer au contenu principal](#main-content)

# Configurer SAML avec Salesforce

Si vous avez configuré Salesforce comme votre fournisseur d’identité (IdP) SAML, utilisez les informations de cette rubrique ainsi que la documentation de Salesforce pour ajouter Tableau Cloud ou Tableau Cloud Manager (TCM) à vos applications basées sur l’authentification unique.

**Remarques :** 

- Ces étapes reflètent l’application Salesforce et peuvent changer à notre insu. Si la procédure décrite ici ne correspond pas aux écrans affichés dans Salesforce, vous pouvez utiliser la [procédure de configuration SAML](https://help.tableau.com/current/online/fr-ca/saml_config_site.htm#SAML) générique ainsi que la documentation de Salesforce.
- Depuis février 2022, l’authentification multifacteur (MFA) avec Salesfoce est une exigence de Tableau Cloud et Salesforce.
- L’ordre des étapes de configuration du fournisseur d’identité peut être différent de ce qui apparaît dans Tableau Cloud ou TCM.

## Étape 1 : Configurer SAML dans Tableau Cloud ou TCM

Pour configurer l’application Salesforce, vous aurez besoin des informations présentes dans les paramètres SAML de Tableau Cloud ou TCM.

1. Connectez-vous à votre site Tableau Cloud en tant qu’administrateur de site, et sélectionnez Paramètres > Authentification.
2. Sur l’onglet Authentification, cliquez sur le bouton Nouvelle configuration, sélectionnez SAML dans la liste déroulante Authentification, puis entrez un nom pour la configuration.
    
    ![Capture d’écran des paramètres d’authentification du site Tableau Cloud -- page nouvelle configuration](/tableau/current/fr-ca/online/fr-ca/Img/saml_config_site3.png)
    
    **Remarque :** Il est impossible de renommer les configurations créées avant janvier 2025 (Tableau 2024.3).

Dans TCM, procédez autrement comme suit :

1. Connectez-vous à TCM en tant qu’administrateur de nuage, et sélectionnez Paramètres > Authentification.
2. Cochez la case Activer une méthode d’authentification supplémentaire et sélectionnez SAML à partir du menu déroulant Authentification.
3. Cliquez sur la flèche déroulante Configuration (obligatoire).

## Étape 2 : Configurer « l’application Tableau Cloud » dans votre fournisseur d’identité

Pour intégrer un fournisseur de services à votre organisation Salesforce, utilisez une application cliente externe qui met en œuvre SAML 2.0. Pour plus d’informations, consultez [Configurer les paramètres et stratégies SAML 2.0 de l’application cliente externe](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5) dans l’aide de Salesforce.

Vous pouvez également suivre les étapes décrites dans [Configurer SSO depuis Salesforce vers Tableau Cloud](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5) (obsolète) si les applications connectées à Salesforce sont toujours disponibles.

## Étape 3 : Ajouter des utilisateurs à un site Tableau Cloud compatible SAML ou un TCM

1. Après avoir terminé les étapes de la configuration de Salesforce, revenez à votre site Tableau Cloud ou TCM.
2. Terminez la configuration SAML en ajoutant les utilisateurs que vous avez attribués dans la page Attribution de profil d’application Salesforce à Tableau Cloud ou TCM en sélectionnant des utilisateurs Tableau Cloud ou TCM existants, ou ajoutez de nouveaux utilisateurs que vous souhaitez approuver pour SAML.
    
    Lorsque vous ajoutez ou importez des utilisateurs, spécifiez également leur type d’authentification. Sur la page Utilisateurs, vous pouvez modifier le type d’authentification des utilisateurs à tout moment après leur ajout. Pour plus d’informations, consultez l’un des articles suivants :
    
    - la rubrique [Ajouter des utilisateurs à un site](https://help.tableau.com/current/online/fr-ca/sites_addusers.htm) ou la rubrique [Importer des utilisateurs](https://help.tableau.com/current/online/fr-ca/users_import.htm) pour Tableau Cloud
    - la rubrique [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm) pour TCM