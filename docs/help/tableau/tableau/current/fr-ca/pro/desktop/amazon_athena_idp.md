---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0514085b2bad88de76f7fc59b52d4bb5e7f43f5ea8eb19d1aacb1a686f4ac95
title: Configurer OAuth IAM Amazon Athena
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/amazon_athena_idp.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/amazon_athena_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aab7cac6e5dfe6c76282124c7181428566f8519d39ba373953df93a7c12b2896
description: Set up OAuth 2.0/OIDC identity federation from an external IdP to Amazon Athena for Tableau.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer OAuth IAM Amazon Athena

Depuis Tableau 2023.2, vous pouvez utiliser OAuth 2.0/OIDC pour fédérer l’identité d’un fournisseur d’identité (IDP) externe dans Amazon Athena.

Selon le fournisseur d’identité, plusieurs étapes sont nécessaires pour configurer l’intégration. Tableau ne fournit que des instructions détaillées sur la manière de configurer les produits Tableau. Pour savoir comment configurer votre fournisseur d’identité (tel que Okta), consultez l’aide et les tutoriels de ce produit. Ce document présente une vue d’ensemble du processus de configuration.

**Remarque** : Pour le moment, les jetons d’actualisation à usage unique (parfois appelés jetons d’actualisation en continu ou rotation des jetons d’actualisation) ne sont pas pris en charge pour les connexions OAuth à Tableau Cloud avec Tabelau Bridge. La prise en charge de ces jetons est prévue pour une future version.

**Remarque :**Les étapes et les liens qui ne font pas partie du contenu de Tableau et de Salesforce peuvent ne pas être mis à jour ou être inexacts.

## Configurer le fournisseur d’identité (IDP)

1. Créez des clients OAuth sur le fournisseur d’identité pour Tableau Desktop et Tableau Server. Le client Desktop active [PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) et utilise les redirections [http://localhost](http://localhost/).
2. Ajoutez les revendications personnalisées requises pour l’autorisation des rôles. Pour plus de détails sur les revendications et les portées, consultez [Portées c. revendications](https://curity.io/resources/learn/scopes-vs-claims/).
3. Créez le fichier de configuration Tableau Oauth. Pour plus de détails sur la procédure à suivre, consultez [Configuration et utilisation d’OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) sur [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth) et des exemples [ici](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth). N’oubliez pas de préfixer les identifiants de configuration Tableau Oauth avec “custom\_”.
4. Installez les fichiers de configuration Tableau OAuth sur les ordinateurs Tableau Desktop et sur les sites Tableau Server et Tableau Cloud, comme expliqué dans le lien de la rubrique Configuration OAuth ci-dessus.

## Configurer le fournisseur d’identité sur AWS

1. Créez l’entité de l’IdP. Consultez la documentation Amazon [Fédération d’identité Web](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html), [Créer un fournisseur d’identité OIDC](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html).
2. Le fournisseur d’identité doit être configuré pour se fédérer avec Athena afin qu’il fonctionne avec le module d’extension du pilote de Tableau. Les informations suivantes sur le fournisseur sont utilisées pour les flux Tableau Server et Tableau Desktop :
    
    AwsCredentialsProviderClass=com.simba.athena.iamsupport.plugin.JwtCredentialsProvider  
    role\_session\_name=AthenaJWT
3. Créez des rôles et des stratégies pour le fournisseur d’identité en particulier. Consultez [Créer un rôle pour OIDC](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html) sur la documentation AWS.

## Configurer des rôles pour Athena

Joignez les stratégies nécessaires pour Athena. Il existe de nombreuses façons de le faire. La première consiste à utiliser des revendications personnalisées. Vous pouvez utiliser des revendications personnalisées dans le jeton openID pour autoriser des rôles. Ces rôles ont accès à d’autres ressources. Pour plus d’informations, consultez :

- Tutoriel : [Configuration de l’accès fédéré des utilisateurs d’Okta à Athena en utilisant Lake Formation et JDBC](https://docs.aws.amazon.com/athena/latest/ug/security-athena-lake-formation-jdbc-okta-tutorial.html).
- [Accès détaillé aux bases de données et tables dans le AWS Glue Data Catalog.](https://docs.aws.amazon.com/athena/latest/ug/fine-grained-access-to-glue-resources.html)

## Connexion à Athena

L’utilisateur doit préciser l’ARN (Amazon Resource Name) du rôle AWS à assumer, puis, sous Fournisseur OAuth, sélectionner la configuration OAuth installée précédemment. Notez que le menu déroulant permettant de sélectionner une configuration n’apparaîtra que s’il y a plusieurs configurations possibles.

Lorsqu’il est correctement configuré, l’utilisateur est redirigé vers l’IdP pour s’authentifier et autoriser les jetons pour Tableau. Tableau reçoit les jetons openid et les actualise. AWS peut valider le jeton et la signature reçus du fournisseur d’identité, extraire les revendications du jeton, vérifier si les revendications sont associées au rôle IAM, et autoriser ou empêcher Tableau d’assumer le rôle au nom de l’utilisateur.

[Exemple : AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html)

![se connecter à la fenêtre Athena](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/athenaidp_signin.png)

## Jetons

Par défaut, Athena OAuth IAM transmet le jeton d’identification au pilote. Pour les clients locaux, notamment ceux qui utilisent Tableau Bridge, vous pouvez utiliser un fichier TDC pour transmettre le jeton d’accès à la place.

<connection-customization class='athena' enabled='true' version='10.0'>
    <vendor name='athena' />
    <driver name='athena' />
    <customizations>
        <customization name='CAP\_OAUTH\_FEDERATE\_ACCCESS\_TOKEN' value='yes'/>
    </customizations>
</connection-customization>

Pour plus d’informations sur la configuration et l’installation des fichiers .tdc, consultez [Personnalisation et optimisation d’une connexion](https://help.tableau.com/current/pro/desktop/fr-ca/connect_customize.htm).

## Configuration d’Okta

Si vous utilisez Okta, il est préférable d’utiliser un « serveur d’autorisation personnalisé » plutôt que le « serveur d’autorisation de l’organisation ». Les serveurs d’autorisation personnalisés offrent plus de souplesse. Un serveur d’autorisation personnalisé, appelé « default », est créé par défaut. L’URL d’autorisation ressemble à l’exemple suivant.

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![tableau de bord Okta](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/athena_okta.png)