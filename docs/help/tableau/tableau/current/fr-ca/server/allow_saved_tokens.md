---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fa8b321fd980c8c9e74da59a747cd4f353cd34694da89529d6d9d77dfe03077
title: Autoriser les jetons d’accès enregistrés
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server/fr-ca/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59b8cdec09e9d49ca07c833dae5fce2250e76e4ecf8f29607c04240afacbca5c
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[Passer au contenu principal](#main-content)

# Autoriser les jetons d’accès enregistrés

Après la configuration de Tableau Server pour OAuth, vous pouvez décider d’autoriser les utilisateurs à gérer leurs propres données d’identification OAuth ou vous souhaitez les gérer centralement. Si vous souhaitez que les utilisateurs gèrent les leurs, vous devez activer les paramètres du profil utilisateur à partir du serveur.

**Remarque :** Si vous n’avez pas encore configuré votre serveur pour activer les connexions de données OAuth, consultez les rubriques associées répertoriées ci-dessous.

**Remarque** : Les jetons d’actualisation à usage unique ne sont pas pris en charge pour les connexions OAuth à Tableau pour le moment. Dans la plupart des cas, vous pouvez configurer votre fournisseur d’identité (comme Okta ou Redshift IDC) pour utiliser des jetons d’actualisation en continu à la place. Pour plus d’informations, consultez la documentation OAuth de votre fournisseur.

1. Se connecter en tant qu’un administrateur serveur de Tableau Server.
2. **Site unique :** Cliquez sur Paramètres \> Général.
    
    **Multisite** : Dans le menu du site, cliquez sur **Gérer tous les sites**, puis cliquez sur Paramètres > Général.
3. Dans la section Informations d’identification enregistrées pour les sources de données, sélectionnez l’option suivante :
    
    - Permettre aux utilisateurs d’enregistrer les mots de passe pour les sources de données (autorise les utilisateurs à enregistrer leurs informations d’identification individuelles avec les sources de données).
    - Autoriser les utilisateurs à enregistrer les jetons d’accès OAuth pour les sources de données
    
    ![](/tableau/current/fr-ca/server/fr-ca/Img/allow_saved_tokens.png)
4. Cliquez sur Enregistrer.

Après avoir coché ces cases, les utilisateurs verront une section Gérer les informations d’identification dans leurs paramètres de profil, où ils peuvent accéder à des jetons pour les connexions aux données OAuth.

![](/tableau/current/fr-ca/server/fr-ca/Img/allow_saved_tokens3.png)

## Gestion des informations d’identification de manière centralisée

Les administrateurs serveur peuvent également gérer leurs informations d’identification OAuth de manière centralisée. Ceci peut bien fonctionner, par exemple, si plusieurs utilisateurs travaillent sur les même données et que vous avez un compte utilisateur dédié pour votre fournisseur de données.

Pour gérer les informations d’identification d’une manière centrale, effectuez la procédure suivante :

- Désélectionnez les cases à cocher décrites à la procédure précédente.
- Modifiez les informations de connexion au fur et à mesure de la publication des sources de données.
    
    Losrque vous modifiez la connexion, vous imbriquez les informations d’identification qui utilisent un jeton d’accès OAuth à la place du nom d’utilisateur ou mot de passe d’un individu.

Si les paramètres pour l’enregistrement des mots de passe et des jetons d’accès ne sont pas activés, la section Gérer les informations d’identification est exclue des paramètres de profil de l’utilisateur.

## Proxy de transfert pour l’authentification OAuth

Pour plus d’informations sur la configuration d’un proxy de transfert avec authentification OAuth pour Tableau Server (Windows uniquement), consultez [Configurer un proxy de transfert pour l’authentification OAuth](https://help.tableau.com/current/pro/desktop/fr-ca/config_proxy_oauth.htm#server) dans l’aide de Tableau.

## Voir également

[Configurer OAuth pour Google](https://help.tableau.com/current/server/fr-ca/config_oauth_google.htm)

[Modifier Salesforce.com OAuth pour utiliser les informations d’identification enregistrées](https://help.tableau.com/current/server/fr-ca/config_oauth_sfdc.htm)

[Configurer OAuth pour les connexions Snowflake sur Tableau Server](https://help.tableau.com/current/server/fr-ca/config_oauth_snowflake.htm)

[Configurer OAuth pour Intuit QuickBooks Online](https://help.tableau.com/current/server/fr-ca/config_oauth_qbo.htm)