---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a0ffabd242d434fd871faed030b350590e02392f78ad507a518389f919f9df4
title: Authentification multifacteur et Tableau Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e0b084ea4c594efe89117c3122efd2b27901303f9a2eea6adeea00991b5f41a
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Authentification multifacteur et Tableau Cloud

[Dans le cadre de l’écosystème Salesforce étendu](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ), nous exigeons que vous, les propriétaires de site, configuriez des mécanismes de sécurité des comptes pour vous-même et pour vos utilisateurs. La façon dont vous pouvez activer la sécurité des comptes dépend des technologies disponibles dans votre entreprise. L’authentification MFA est devenue une exigence de Tableau Cloud à partir du 1er février 2022. MFA est un outil efficace pour améliorer la sécurité de connexion et protéger votre entreprise et ses données contre les menaces de sécurité. Pour plus d’informations, consultez la [FAQ sur l’authentification multifacteur Salesforce](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) dans l’aide de Salesforce.

Afin de répondre aux exigences en matière d’authentification multifacteur, vous pouvez utiliser votre fournisseur d’identité (IdP) d’authentification unique (SSO). Si vous ne travaillez pas directement avec un IdP, vous pouvez activer MFA pour l’authentification Tableau à l’aide de la fonctionnalité Tableau avec MFA.

**Important :** si vous décidez d’utiliser Tableau avec MFA, consultez cette rubrique dans son intégralité, en particulier [Récupérer l’accès au site après avoir été verrouillé](#mfa_lockedout).

## Comptes utilisateur et authentification multifacteur

L’authentification multifacteur (MFA) est une méthode d’authentification de compte sécuritaire qui requiert que les utilisateurs prouvent leur identité en fournissant au moins deux pièces d’identité (facteurs) lorsqu’ils se connectent à Tableau Cloud. Le premier facteur est l’information unique que vos utilisateurs connaissent : leur nom d’utilisateur et mot de passe. Les autres facteurs sont des méthodes de vérification que les utilisateurs ont en leur possession, comme une application d’authentification, une clé de sécurité ou un authentificateur intégré.

En appliquant plusieurs facteurs lorsque les utilisateurs se connectent à Tableau Cloud, MFA entrave les menaces courantes telles que les attaques par hameçonnage et les prises de contrôle de compte. MFA est un outil efficace pour améliorer la sécurité de connexion et protéger votre entreprise et ses données contre les menaces de sécurité.

> **Méthode recommandée : SSO avec MFA :** Si vous utilisez actuellement l’IdP SSO de votre organisation avec la MFA pour renforcer votre sécurité, continuez à le faire. Sinon, pour satisfaire à l’exigence MFA, configurez votre site de manière à utiliser l’authentification unique et activer MFA avec votre fournisseur d’identité d’authentification unique. Vous pouvez configurer les utilisateurs de votre site pour qu’ils s’authentifient auprès de Google, de Salesforce ou du fournisseur SAML.
> 
> **Méthode alternative : Tableau avec MFA :** Si vous ne travaillez pas directement avec un IdP SSO ou si vous utilisez TableauID, vous pouvez vous conformer aux exigences en matière d’authentification MFA en activant la MFA avec l’authentification Tableau. Cette fonctionnalité active une étape d’authentification supplémentaire consistant à utiliser une méthode de vérification avant de pouvoir être authentifié avec succès sur le site.
> 
> Tableau avec MFA prend en charge les méthodes de vérification suivantes :
> 
> - Application Salesforce Authenticator
> - Applications tierces d’authentification par code d’accès à usage unique basé sur le temps (TOTP), y compris Google Authenticator, Microsoft Authenticator et Authy
> - Clés de sécurité prenant en charge WebAuthn ou U2F, telles que YubiKey de Yubico ou Titan de Google
> - Authentificateurs intégrés, tels que Touch ID, Face ID et Windows Hello
> - Codes de récupération (comme solution de secours uniquement)
> 
> **Important :** les clés de sécurité prenant en charge WebAuthn ou U2F et les authentificateurs intégrés ne peuvent pas être utilisés lors de l’authentification auprès de Tableau Cloud depuis Tableau Desktop, Tableau Prep Builder, Tableau Bridge et Tableau Content Migration Tool. Si l’une de ces méthodes de vérification a été enregistrée, vous (et vos utilisateurs) pouvez enregistrer une méthode de vérification supplémentaire depuis votre page Paramètres de Mon compte dans Tableau Cloud.
> 
> Pour comparer les méthodes de vérification prises en charge et examiner les exigences d’utilisation, consultez la rubrique [Méthodes de vérification pour l’authentification multifacteur](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) dans l’aide de Salesforce.

## Activer l’authentification MFA avec l’authentification Tableau

Si votre organisation ne travaille pas directement avec un IdP SSO, vous pouvez vous conformer aux exigences en matière d’authentification MFA en utilisant l’authentification MFA par défaut de Tableau. Pour plus d’informations, consultez [À propos de l’authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-ca/security_auth.htm#mfa_requirement).

Si Tableau n’a pas encore mis à jour votre site pour exiger l’authentification multifacteur (MFA) avec Tableau, suivez les étapes suivantes pour activer la MFA. Vous pouvez également voir un aperçu de ce processus dans la vidéo [Application de l’authentification multifacteur | Tableau Cloud](https://www.youtube.com/watch?v=U8909ayNKjI) sur YouTube.

1. Connectez-vous à Tableau Cloud à l’aide de vos identifiants d’administrateur de site et accédez à la page Utilisateurs.
2. À côté du premier utilisateur répertorié, procédez comme suit :
    
    1. Cliquez sur le menu Actions, sélectionnez Authentification, puis sélectionnez Tableau avec MFA.
        
        ![Une boîte de dialogue avec des options pour authentifier les utilisateurs avec ou sans authentification multifacteur.](/tableau/current/fr-ca/online/fr-ca/Img/mfa_option_new_sites.png)
    2. Cliquez sur Mettre à jour pour enregistrer les modifications.
3. Répétez l’étape 2 pour chaque utilisateur répertorié, y compris les administrateurs de site.

Après que les utilisateurs se soient connectés à Tableau Cloud avec leur nom d’utilisateur et mot de passe Tableau, ils pourraient être invités à choisir l’une des méthodes de vérification prise en charge. Pour plus d’information sur le processus utilisateur d’enregistrement et de gestion d’une méthode de vérification, consultez [S’inscrire à l’authentification multifacteur](https://help.tableau.com/current/online/fr-ca/to_signin.htm#mfa_register_user).

Pour un aperçu de l’expérience de connexion MFA pour Tableau Bridge, tabcmd 2.0 et l’API Tableau REST, regardez la vidéo [Authentification multifacteur : post-application | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM) sur YouTube.

### Meilleures pratiques MFA pour les comptes d’administrateur de site

Lors de l’activation de l’authentification multifacteur pour vos utilisateurs Tableau, nous vous recommandons d’appliquer les pratiques exemplaires suivantes pour les comptes d’administrateur de site :

- **Enregistrer au moins deux méthodes de vérification :** pour chaque compte d’administrateur de site, enregistrez au moins deux méthodes de vérification afin de réduire le risque d’être verrouillé hors du site. Par exemple, après vous être enregistré pour utiliser une méthode de vérification principale, nous vous recommandons d’ajouter l’option Codes de récupération pour générer un ensemble de codes de récupération comme solution de secours.
- **Désigner au moins un compte d’administrateur de site pour gérer les utilisateurs et l’authentification MFA :** désignez au moins un compte de niveau administrateur de site (Administrateur de site - Creator ou Administrateur de site - Explorer) qui dispose des autorisations nécessaires pour gérer les utilisateurs et les paramètres MFA. La redondance peut aider à empêcher les délais d’accès administrateur qui peuvent survenir si l’accès au site d’un autre administrateur est bloqué.

### Gérer les méthodes de vérification

Vous (et vos utilisateurs) pouvez gérer les méthodes de vérification depuis la page Paramètres de Mon compte. Après avoir cliqué sur le lien Gérer les méthodes de vérification MFA, vous pouvez ajouter ou supprimer des méthodes de vérification supplémentaires, y compris l’ajout de codes de récupération.

![Une flèche courbée pointe vers une liste de méthodes de vérification.](/tableau/current/fr-ca/online/fr-ca/Img/mfa_manage_methods.png)

### À propos des codes de recouvrement - uniquement en cas d’urgence

Pour réduire le risque d’un scénario de verrouillage, nous vous recommandons (ainsi qu’à vos utilisateurs) d’ajouter l’option Codes de récupération en tant que sauvegarde après l’enregistrement pour MFA. Les codes de récupération, à utiliser uniquement en cas d’urgence, vous permettent de vous connecter à Tableau Cloud si vous n’avez pas accès à vos méthodes de vérification MFA habituelles. Si vous ajoutez l’option Codes de récupération, une liste de dix codes à usage unique est générée pour vous permettre de vous connecter à Tableau Cloud.

**Important :** 

- Puisque la liste de codes n’est plus accessible après que vous ayez ajouté l’option Codes de récupération, copiez immédiatement ces codes et rangez-les à dans un endroit sécuritaire et protégé, afin de pouvoir les utiliser en cas d’urgence.
- Les codes de récupération ne sont pas prévus comme méthode de vérification principale et ils ne devraient être utilisés qu’en tant que **solution de secours**. Les codes de récupération sont plutôt conçus pour les situations d’urgence, lorsque vous n’avez pas accès à vos méthodes de vérification MFA habituelles.

### Récupérer l’accès au site après avoir été verrouillé

**Important :** nous vous recommandons vivement (ainsi qu’à vos utilisateurs) d’enregistrer l’option Codes de récupération pour éviter d’être verrouillé hors de votre site. Les codes de récupération ne doivent être utilisés qu’en cas d’urgence.

Si vous perdez toutes vos méthodes de vérification habituelles, vous devez réinitialiser vos méthodes de vérification MFA pour retrouver l’accès au site. Le processus de réinitialisation des méthodes de vérification MFA dépend de votre rôle et de votre appartenance à un ou plusieurs sites. Consultez le tableau ci-dessous pour déterminer les prochaines étapes.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Votre rôle</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisateur visé</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Membre du site visé</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Peut réinitialiser la MFA?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Raison ou prochaines étapes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Administrateur de site</td><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Administrateur de site ou utilisateur du site</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Site unique</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oui</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réinitialisez les méthodes de vérification depuis la page <span class="uicontrol">Utilisateurs</span>. Pour plus d’informations, consultez <a href="#reset_verifiers" class="xref">Réinitialiser les méthodes de vérification</a> ci-dessous.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plusieurs sites, même locataire</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Les administrateurs de site ne peuvent pas réinitialiser les méthodes de vérification MFA pour les utilisateurs multisite. Seuls les administrateurs nuagiques TCM peuvent réinitialiser les méthodes de vérification pour les utilisateurs multisite. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/online/fr-ca/cloud_manager_auth.htm#reset_mfa" class="xref">Réinitialiser les méthodes de vérification</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plusieurs sites, différents locataires</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour des raisons de sécurité, les administrateurs de site ou les administrateurs nuagiques TCM ne peuvent pas réinitialiser les méthodes de vérification pour les utilisateurs sur plusieurs locataires. Pour plus d’informations, consultez <a href="#reset_verifiers_multi_tenant" class="xref">À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires</a> ci-dessous.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Seul administrateur de site sur le site</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vous-même</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Site unique</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Communiquez avec votre gestionnaire de compte Tableau. Pour plus d’informations, consultez <a href="#reset_verifiers_only_admin" class="xref">Récupérer l’accès au site en tant que seul administrateur de site</a> ci-dessous.</td></tr></tbody></table>

#### Réinitialiser les méthodes de vérification

Pour activer l’accès au site, réinitialisez les méthodes de vérification MFA Tableau depuis la page Utilisateurs dans Tableau Cloud.

**Important :** Pour des raisons de sécurité, un administrateur de site peut uniquement réinitialiser les méthodes de vérification d’un utilisateur appartenant à un seul site. Toutefois, si vous êtes également un administrateur de nuage, vous pouvez utiliser Tableau Cloud Manager (TCM) [pour réinitialiser les méthodes de vérification](https://help.tableau.com/current/online/fr-ca/cloud_manager_auth.htm#reset_mfa) des utilisateurs sur plusieurs sites. Si vous ne remplissez pas l’une de ces exigences, contactez l’assistance de Tableau pour déposer une demande d’assistance pour la réinitialisation des méthodes de vérification d’un utilisateur. Pour plus d’informations, consultez la rubrique [Comment soumettre une demande d’assistance via l’aide de Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1) dans la base de connaissances.

1. Connectez-vous à Tableau Cloud en tant qu’administrateur de site.
2. Accédez à la page Utilisateurs et sélectionnez l’utilisateur qui doit récupérer l’accès au site.
3. Cliquez sur le menu Actions et sélectionnez Réinitialiser les méthodes de vérification MFA.
4. Sur la page Profil de l’utilisateur, cliquez sur l’onglet Paramètres, puis cliquez sur le bouton Réinitialiser les méthodes de vérification MFA.  
    **Remarque :** pour voir le bouton Réinitialiser les vérificateurs d’authentification multifacteur (MFA), la méthode d’authentification de l’utilisateur doit être définie sur Tableau et l’authentification multifacteur (MFA).
5. Lorsque les méthodes de vérification MFA ont été vérifiées, contactez l’utilisateur et demandez-lui de suivre la procédure décrite dans [S’inscrire à l’authentification multifacteur](https://help.tableau.com/current/online/fr-ca/to_signin.htm#mfa_register_user) pour se réinscrire à l’authentification multifacteur.

**Remarque :** Pour réinitialiser les méthodes de vérification des utilisateurs sur plusieurs sites ou pour les utilisateurs de Tableau Cloud Manager (TCM), consultez [Réinitialiser les méthodes de vérification](https://help.tableau.com/current/online/fr-ca/cloud_manager_auth.htm#reset_mfa) pour les administrateurs nuagiques.

#### Récupérer l’accès au site en tant que seul administrateur de site

Si vous êtes le seul administrateur de site et que vous perdez toutes vos méthodes de vérification MFA habituelles dans Tableau, adressez-vous à votre gestionnaire de compte Tableau.

Pour retrouver l’accès à Tableau Cloud, Tableau doit confirmer votre identité manuellement et réinitialiser les méthodes de vérification. Pour garantir un processus fluide de récupération de compte, gardez les points suivants à l’esprit :

- Tableau peut utiliser les renseignements de votre profil TableauID (sur [Tableau.com](http://tableau.com/)) pour valider votre identité. Par conséquent, il est important de garder à jour les informations de votre profil, telles que votre numéro de téléphone. Pour plus d’informations sur la modification de votre profil TableauID, consultez [Modification de votre nom, titre ou adresse de courriel dans la communauté Tableau](https://community.tableau.com/s/changing-contact-information) sur le site de la communauté Tableau.
- Si vous avez accès à l’assistance Premium et avez besoin d’assistance durant la fin de semaine, vous pouvez déposer une demande d’assistance Tableau. Pour plus d’informations, consultez l’article [Soumettre une demande d’assistance à partir du formulaire Web](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform?lang=fr-ca) dans la base de connaissances.

Pour plus d’informations, consultez l’article [Réinitialisation de l’authentificateur Tableau Cloud pour Tableau ID avec l’authentification multifacteur](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication?lang=fr-ca) dans la base de connaissances.

#### À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires

Une bonne pratique de sécurité consiste à communiquer avec l’assistance Tableau pour réinitialiser l’authentification MFA avec les méthodes de vérification Tableau pour les utilisateurs qui appartiennent à des sites sur plusieurs locataires.

Pour contacter l’assistance Tableau, suivez les étapes décrites dans l’article de la base de connaissances : [Comment soumettre une demande d’assistance dans l’aide de Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).