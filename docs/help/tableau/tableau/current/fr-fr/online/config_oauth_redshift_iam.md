---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81a62fc90ccd153522404a5e40281eb3d21b8aaa98bcad1c68b722f7747605c2
title: Configurer Amazon Redshift IAM OAuth
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/config_oauth_redshift_iam.md
canonical_url: https://help.tableau.com/current/online/fr-fr/config_oauth_redshift_iam.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 492474ca7493d9675b9769d7c155525d1225d99f41663fcc9e8cecddc91fcf4a
description: Set up Amazon Redshift IAM OAuth identity federation from an external IdP for Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer Amazon Redshift IAM OAuth

Ces instructions concernent l’ancien service AWS IAM.Pour l’intégration d’IAM IDC, voir [Configurer Amazon Redshift IAM Identity Center OAuth](https://help.tableau.com/current/online/fr-fr/config_oauth_redshift_iam_idc.htm).

Selon le fournisseur d’identité, plusieurs étapes différentes sont nécessaires pour configurer l’intégration.Nous vous présentons ici un aperçu général.Tableau ne peut pas fournir d’instructions détaillées de configuration d’AWS ou de l’IdP, seule l’approche générale est décrite ci-dessous.

**Remarque** : les jetons d’actualisation à usage unique (parfois appelés jetons d’actualisation continus ou rotation des jetons d’actualisation) ne sont pas pris en charge actuellement pour les connexions OAuth à Tableau Cloud à l’aide de Tableau Bridge. La prise en charge de ces jetons est prévue pour une version future.

## Étape 1 : Configurer l’IDP

1. Créez des clients OAuth sur l’IdP pour Tableau Desktop et Tableau Server ou Tableau Cloud.Le client Desktop doit activer `PKCE` et utiliser les redirections `http://localhost`.
2. Ajoutez des revendications personnalisées pour l’autorisation concernant des rôles.En particulier, si vous utilisez IAM d’origine, vous souhaiterez peut-être ajouter des revendications pour `DbUser` et `DbGroups`.Vous pourrez les utiliser ultérieurement dans vos stratégies IAM.
3. Créez des fichiers de configuration Tableau OAuth.Consultez la documentation sur [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentation OAuth sur GitHub") et des exemples [ici](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Exemples OAuth sur GitHub.").N’hésitez pas à nous envoyer des exemples d’autres fournisseurs d’identité.
    
    1. Veillez à ajouter le préfixe « `custom_` » aux ID de configuration Tableau OAuth.
        
        **Remarque :** les ID de configuration Oauth ont une limite maximum de 36 caractères.Les identifiants plus longs ne génèrent pas nécessairement d’erreur, mais ne fonctionneront pas.
    2. Si votre IdP prend en charge le port localhost dynamique, désactivez `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`.Dans le cas contraire, veillez à ajouter plusieurs URL de rappel localhost à la liste d’autorisations dans le fichier de configuration et sur l’IdP.
4. Installez les nouveaux fichiers de configuration Tableau OAuth dans le dossier `OAuthConfigs` associé à chaque application sur les hôtes de bureau (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) et sur chaque site Tableau Server et Tableau Cloud qui utilisera OAuth.

## Configurer l’IdP sur AWS

1.Créez le modèle d’IdP sur AWS.Consultez la documentation Amazon [À propos de la fédération d’identité web](https://docs.aws.amazon.com/fr_fr/IAM/latest/UserGuide/id_roles_providers_oidc.html "Documentation AWS sur la fédération d’identité web") et [Création de fournisseurs d’identité OpenID Connect (OIDC)](https://docs.aws.amazon.com/fr_fr/IAM/latest/UserGuide/id_roles_providers_create_oidc.html "Documentation AWS sur la création d’un fournisseur d’identité OIDC").

2.Créez des rôles et des stratégies spécifiquement conçus pour l’IdP.Consultez [Création d’un rôle pour OIDC](https://docs.aws.amazon.com/fr_fr/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html "Documentation AWS pour la création de rôles pour OIDC") dans la documentation AWS.

## Configurer les rôles pour les utilisateurs de Redshift

Joignez les stratégies nécessaires pour Redshift.Vous pouvez utiliser des revendications personnalisées depuis le jeton pour les autorisations de rôles.La [documentation AWS](https://docs.aws.amazon.com/fr_fr/redshift/latest/mgmt/options-for-providing-iam-credentials.html "Documentation AWS expliquant comment fournir les informations d’identification IAM") présente plusieurs exemples utilisant SAML.Vous pouvez facilement les adapter à OAuth.Dans le cas d’OAuth, les revendications sont simplement « `DbUser` », « `DbGroups` », etc.

Voici un exemple de stratégie tirée de la documentation AWS :

{  
"Version": "2012-10-17",  
"Statement": \[  
{  
"Effect": "Allow",  
"Action": "redshift:GetClusterCredentials",  
"Resource": \[  
"arn:aws:redshift:us-west-1:123456789012:dbname:cluster-identifier/dev",  
"arn:aws:redshift:us-west-1:123456789012:dbuser:cluster-identifier/${redshift:DbUser}",  
"arn:aws:redshift:us-west-1:123456789012:cluster:cluster-identifier"  
\],  
"Condition": {  
"StringEquals": {  
"aws:userid": "AROAJ2UCCR6DPCEXAMPLE:${redshift:DbUser}@example.com"  
}  
}  
},  
{  
"Effect": "Allow"  
"Action": "redshift:CreateClusterUser",  
"Resource": "arn:aws:redshift:us-west-1:12345:dbuser:cluster-identifier/${redshift:DbUser}"  
},  
{  
"Effect": "Allow",  
"Action": "redshift:JoinGroup",  
"Resource": "arn:aws:redshift:us-west-1:12345:dbgroup:cluster-identifier/my\_dbgroup"  
},  
{  
"Effect": "Allow",  
"Action": \[  
"redshift:DescribeClusters",  
"iam:ListRoles"  
\],  
"Resource": "\*"  
}  
\]  
}

## Connexion à Redshift

L’utilisateur doit spécifier l’ARN du rôle à présupposer, puis sélectionner la configuration OAuth installée précédemment.

![](/tableau/current/fr-fr/online/fr-fr/Img/redshift_oauth__iam_connect.png)

Une fois la configuration correctement effectuée, l’utilisateur est redirigé vers l’IdP pour authentifier et autoriser des jetons pour Tableau.Tableau reçoit des jetons openid et refresh.AWS est capable de valider le jeton et la signature depuis l’IdP, d’extraire les revendications du jeton, de rechercher le mappage de l’utilisateur au rôle IAM et d’autoriser Tableau ou non à présupposer le rôle pour le compte de l’utilisateur.(autrement dit, [AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html "Documentation AWS concernant AssumeRoleWithWebIdentity")).

## Jetons

Par défaut, Redshift OAuth IAM transmet le jeton d’identification au pilote.Pour les clients sur site, y compris ceux qui utilisent Tableau Bridge, vous pouvez utiliser un fichier TDC pour transmettre le jeton d’accès.

<connection-customization class='redshift' enabled='true' version='10.0'>
	<vendor name='redshift' />
	<driver name='redshift' />
	<customizations>
		<customization name='CAP\_OAUTH\_FEDERATE\_ACCESS\_TOKEN' value='yes'/>
	</customizations>
</connection-customization>
		

Pour plus d’informations sur la configuration et l’installation des fichiers .tdc, consultez [Personnalisation et optimisation d’une connexion](https://help.tableau.com/current/pro/desktop/fr-fr/connect_customize.htm) et [Utilisation d’un fichier .tdc avec Tableau Server](https://help.salesforce.com/s/articleView?id=001458291&type=1).

## À propos de la fédération de groupe

Lorsque vous utilisez l’authentification OAuth avec un rôle IAM, vous pouvez choisir si vous utilisez ou non la fédération de groupe.Ce choix modifiera la manière dont le connecteur interagit avec l’API d’authentification pour l’interface avec Redshift.

- Lorsque la case Fédération de groupe (disponible dans les versions 2025.1 et supérieures) est cochée lors de la connexion, le pilote Redshift utilise l’API [`getClusterCredentialsWithIAM`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentialsWithIAM.html) pour obtenir les informations d’identification dans les clusters provisionnés.
- Lorsque la case Fédération de groupe n’est pas cochée, l’API [`getClusterCredentials`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentials.html) est utilisée à la place.

Ces deux API renvoient des jetons IAM avec des propriétés légèrement différentes.Pour plus d’informations, consultez la documentation de l’API AWS (voir lien ci-dessus) et la page [Options du pilote OBDC](https://docs.aws.amazon.com/fr_fr/redshift/latest/mgmt/odbc20-configuration-options.html "Informations sur la configuration d’ODBC 2.0 avec AWS").

#### Remarques sur l’utilisation

- Pour Tableau Desktop et Tableau Prep Builder avant la version 2024.3, vous pouvez utiliser le champ de configuration avancée du pilote à l’aide de « group\_federation=1 ».ou un fichier TDC pour définir des propriétés de connexion personnalisées.Pour plus d’informations sur l’utilisation d’un TDC, consultez [Personnalisation et optimisation d’une connexion](https://help.tableau.com/current/pro/desktop/fr-fr/connect_customize.htm).
- À compter de la version 2024.3, la boîte de dialogue de connexion contient un champ group\_federation pour les environnements sur site (Tableau Desktop, Tableau Prep Builder et Tableau Server).Cette fonctionnalité sera disponible dans Tableau Cloud à partir de la version 2025.1 (disponible en février 2025).
- Pour utiliser la fédération de groupe avec Tableau Server, group\_federation doit être ajouté à la liste d’autorisations supplémentaires ODBC.Pour plus d’informations, consultez [Personnaliser la chaîne de connexion pour les connecteurs natifs](https://help.tableau.com/current/pro/desktop/fr-fr/connect_string_custom.htm).

## Okta

Dans le cas d’Okta, il est préférable d’utiliser un « serveur d’autorisation personnalisé » plutôt que le « serveur d’autorisation de l’organisation ».Les serveurs d’autorisation personnalisés sont plus flexibles.Un serveur d’autorisation personnalisé est créé par défaut et porte le nom « default ».L’URL d’autorisation devrait se présenter comme suit :

https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize

![](/tableau/current/fr-fr/online/fr-fr/Img/redshift_oauth_iam_okta_800x332.png)

## Mettre à jour le pilote

Pour Redshift OAuth utilisant le service IAM d’origine, vous pouvez utiliser au choix :

- Pilote Redshift ODBC v1 à partir de la version 1.59, téléchargeable sur [https://docs.aws.amazon.com/fr\_fr/redshift/latest/mgmt/configure-odbc-connection.html](https://docs.aws.amazon.com/fr_fr/redshift/latest/mgmt/configure-odbc-connection.html "Téléchargez le pilote Redshift ODBC V1 depuis Amazon").
- Pilote Redshift ODBC v2 à partir de la version 2.0.1.0, téléchargeable sur [https://github.com/aws/amazon-redshift-odbc-driver/tags](https://github.com/aws/amazon-redshift-odbc-driver/tags "Téléchargez le pilote Redshift ODBC V2 depuis Amazon").Notez qu’il n’y a pas de pilote v2 pour OSX.

## Résolution des problèmes

La meilleure façon de diagnostiquer ces erreurs est de supprimer Tableau de l’image.Vous pouvez également faire un test en utilisant le gestionnaire de pilotes ou un outil similaire.Ceci est uniquement destiné au dépannage : vous ne devez pas utiliser un DSN ou le connecteur « Autre ODBC » pour une utilisation régulière de cette fonctionnalité.Pour que le test soit valide, les paramètres doivent être les mêmes que ceux indiqués ci-dessous, à l’exception des informations sur le cluster, la base de données, le jeton et l’espace de noms.

**Remarque :** ne spécifiez pas DbUser ou DbGroups dans la chaîne de connexion du DSN lors du test car Tableau n’y a pas accès et ne peut pas les inclure dans la chaîne de connexion.Vous pouvez les inclure dans les revendications de jeton.

Si vous voyez un message d’erreur concernant un jeton non valide/expiré provenant du pilote lors de la première connexion (il aura un code d’erreur SQLState comme \[28000\] ou \[08001\] dans le message d’erreur), cela signifie que Tableau a terminé avec succès le flux OAuth et échoué au niveau du pilote,et qu’il y a donc une erreur de configuration du côté d’AWS ou de l’IdP.Le pilote peut également renvoyer des erreurs d’autorisations, ce qui échappe également au contrôle de Tableau.

Avant de lancer le test, vous devez obtenir un jeton d’accès (par défaut pour IAM IDC) ou un jeton d’actualisation (si personnalisé) à envoyer au pilote.

Voici un exemple avec Okta.Presque tous les IdP procèdent de manière très similaire.Notez que, pour utiliser ce flux, vous devez avoir activé le type d’attribution de mot de passe du propriétaire de la ressource.Remplacez l’URL de l’IdP, le secret client, l’ID client, le nom d’utilisateur et le mot de passe.

curl -X POST "https://OKTA\_URL/v1/token" \\  
\-H 'accept: application/json' \\  
\-H "Authorization: Basic $(echo -n 'CLIENTID:CLIENTSECRET' | base64)" \\  
\-H "Content-Type: application/x-www-form-urlencoded" \\  
\-d "grant\_type=password&username=USER&password=PASSWORD&scope=openid"

Une fois que vous avez le jeton, vous pouvez utiliser un DSN à des fins de test.Sous Windows, vous pouvez utiliser le gestionnaire de pilotes ODBC.Sous Mac, vous pouvez utiliser l’interface utilisateur du gestionnaire de pilotes iODBC.Sous Linux, vous pouvez utiliser l’outil de ligne de commande isql inclus avec Tableau Server dans le dossier customer-bin.

Les plug-ins qui utilisent un profil AWS fixe ne fonctionneront que si vous souhaitez utiliser le même profil pour tous les utilisateurs de cette connexion.Les autres plug-ins OAuth nécessitent un accès direct au navigateur système, qui ne fonctionne pas côté serveur.

Vous trouverez ci-dessous un exemple d’utilisation du gestionnaire de pilotes ODBC sous Windows.

![](/tableau/current/fr-fr/online/fr-fr/Img/redshift_oauth_iam_troubleshoot.jpg)