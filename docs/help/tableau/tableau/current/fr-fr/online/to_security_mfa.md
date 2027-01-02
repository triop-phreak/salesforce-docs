---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94e075fdad8f94182ce20e2de679fb911cdf73a28de1f32bad19e56917fe7348
title: Authentification multifacteur et Tableau Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff6545049b5a3f39c5d109c0f06d96f3f64909d097698f9715a7adc1e975772b
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Authentification multifacteur et Tableau Cloud

[Dans le cadre de l’écosystème Salesforce plus large](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ), nous vous demandons, à vous en tant que propriétaires de sites, de configurer des mécanismes de sécurité des comptes pour vous et vos utilisateurs. La façon dont vous pouvez activer la sécurité des comptes dépend des technologies disponibles dans votre entreprise. L’authentification MFA est devenue une exigence de Tableau Cloud depuis le 1er février 2022. MFA est un outil efficace pour améliorer la sécurité de connexion et protéger votre entreprise et ses données contre les menaces de sécurité. Pour plus d’informations, consultez la [FAQ sur l’authentification multifacteur Salesforce](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) dans l’aide de Salesforce.

Pour satisfaire à l’exigence MFA, vous pouvez utiliser votre fournisseur d’identité (IdP) avec authentification unique (SSO). Si vous ne travaillez pas directement avec un IdP, vous pouvez activer l’authentification MFA avec Tableau à l’aide de la fonctionnalité Tableau avec MFA.

**Important :** si vous décidez d’utiliser Tableau avec MFA, consultez cette rubrique dans son intégralité, en particulier [Récupérer l’accès au site après avoir été verrouillé](#mfa_lockedout).

## Comptes utilisateur et authentification multifacteur

L’authentification multifacteur (MFA) est une méthode d’authentification de compte sécurisée qui oblige les utilisateurs à prouver leur identité en fournissant au moins deux informations (facteurs) lorsqu’ils se connectent à Tableau Cloud. Le premier facteur est constitué d’informations uniques que vos utilisateurs connaissent : leurs noms d’utilisateur et mots de passe. Les autres facteurs sont les méthodes de vérification que les utilisateurs ont en leur possession, telles qu’une application d’authentification, la clé de sécurité ou l’authentificateur intégré.

En appliquant plusieurs facteurs lorsque les utilisateurs se connectent à Tableau Cloud, MFA entrave les menaces courantes telles que les attaques de phishing et les prises de contrôle de compte. MFA est un outil efficace pour améliorer la sécurité de connexion et protéger votre entreprise et ses données contre les menaces de sécurité.

> **Méthode recommandée - SSO avec MFA :** si vous utilisez actuellement l’IdP SSO de votre entreprise pour améliorer votre sécurité avec MFA, continuez à le faire. Sinon, pour satisfaire à cette exigence MFA, configurez votre site de manière à utiliser SSO et activez MFA avec votre IdP SSO. Vous pouvez configurer les utilisateurs de votre site pour qu’ils s’authentifient auprès de Google, de Salesforce ou du fournisseur SAML.
> 
> **Méthode alternative - Tableau avec MFA** : si vous ne travaillez pas directement avec un IdP SSO, ou si vous utilisez TableauID, vous pouvez satisfaire à l’exigence MFA en activant MFA avec l’authentification Tableau. Cette fonctionnalité permet une étape supplémentaire consistant à utiliser une méthode de vérification avant d’être authentifié avec succès sur le site.
> 
> Tableau avec MFA prend en charge les méthodes de vérification suivantes :
> 
> - Application Salesforce Authenticator
> - Applications d’authentification tierces par code d’accès à usage unique basé sur le temps (TOTP), y compris Google Authenticator, Microsoft Authenticator et Authy
> - Clés de sécurité prenant en charge WebAuthn ou U2F, telles que Yubico YubiKey ou Google Titan Security Key
> - Authentificateurs intégrés, y compris Touch ID, Face ID et Windows Hello
> - Codes de récupération (comme sauvegarde uniquement)
> 
> **Important :** les clés de sécurité prenant en charge WebAuthn ou U2F et les authentificateurs intégrés ne peuvent pas être utilisés lors de l’authentification auprès de Tableau Cloud depuis Tableau Desktop, Tableau Prep Builder, Tableau Bridge et Tableau Content Migration Tool. Si l’une de ces méthodes de vérification a été enregistrée, vous-même (et vos utilisateurs) pouvez enregistrer une autre méthode de vérification depuis la page Paramètres de Mon compte dans Tableau Cloud.
> 
> Pour comparer les méthodes de vérification prises en charge et examiner les exigences d’utilisation, consultez la rubrique [Méthodes de vérification pour l’authentification multifacteur](https://help.salesforce.com/s/articleView?id=sf.mfa_supported_verification_methods.htm&type=5) dans l’aide de Salesforce.

## Activer l’authentification MFA avec l’authentification Tableau

Si votre entreprise ne travaille pas directement avec un IdP SSO, vous pouvez satisfaire à l’exigence MFA avec l’authentification Tableau avec MFA par défaut. Pour plus d’informations, consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-fr/security_auth.htm#mfa_requirement).

Si Tableau n’a pas encore mis à jour votre site pour exiger Tableau avec MFA, suivez les étapes ci-dessous pour activer MFA. Vous pouvez également voir un aperçu de ce processus dans la vidéo [Application de l’authentification multifacteur | Tableau Cloud](https://www.youtube.com/watch?v=U8909ayNKjI) sur YouTube.

1. Connectez-vous à Tableau Cloud à l’aide de vos informations d’identification d’administrateur de site et accédez à la page Utilisateurs.
2. À côté du premier utilisateur répertorié, procédez comme suit :
    
    1. Cliquez sur le menu Actions, sélectionnez Authentification, puis sélectionnez Tableau avec MFA.
        
        ![Une boîte de dialogue avec des options pour authentifier les utilisateurs avec ou sans authentification multifacteur.](/tableau/current/fr-fr/online/fr-fr/Img/mfa_option_new_sites.png)
    2. Cliquez sur Mettre à jour pour enregistrer les modifications.
3. Répétez l’étape 2 pour chaque utilisateur répertorié, y compris les administrateurs de site.

Une fois connectés à Tableau Cloud avec leur nom d’utilisateur et leur mot de passe Tableau, les utilisateurs sont invités à choisir une méthode de vérification prise en charge. Pour plus d’informations sur le processus utilisateur d’enregistrement et de gestion d’une méthode de vérification, consultez [S’inscrire à l’authentification multifacteur](https://help.tableau.com/current/online/fr-fr/to_signin.htm#mfa_register_user).

Pour un aperçu de l’expérience de connexion MFA pour Tableau Bridge, tabcmd 2.0 et l’API REST de Tableau, consultez la vidéo [Authentification multifacteur : post-application | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM) sur YouTube.

### Meilleures pratiques MFA pour les comptes d’administrateur de site

Lors de l’activation de l’authentification multifacteur (MFA) pour vos utilisateurs, nous recommandons les meilleures pratiques suivantes pour les comptes d’administrateur de site :

- **Enregistrer au moins deux méthodes de vérification :** pour chaque compte d’administrateur de site, enregistrez au moins deux méthodes de vérification afin de réduire le risque d’être verrouillé hors du site. Par exemple, après avoir enregistré une méthode de vérification principale, nous vous recommandons d’ajouter l’option Codes de récupération pour générer un ensemble de codes de récupération en tant que sauvegarde.
- **Désigner au moins deux comptes d’administrateur de site pour gérer les utilisateurs et l’authentification multifacteur :** désignez au moins deux comptes de niveau administrateur de site (Administrateur de site - Creator ou Administrateur de site - Explorer) qui disposent des autorisations nécessaires pour gérer les utilisateurs et les paramètres MFA. Cette redondance permet d’éviter les retards d’accès administrateur si un autre administrateur est verrouillé hors du site.

### Gérer les méthodes de vérification

Vous (et vos utilisateurs) pouvez gérer les méthodes de vérification depuis la page Paramètres de Mon compte. Après avoir cliqué sur le lien Gérer les méthodes de vérification MFA, vous pouvez ajouter ou supprimer des méthodes de vérification supplémentaires, y compris ajouter des codes de récupération.

![Une flèche courbée pointe vers une liste de méthodes de vérification.](/tableau/current/fr-fr/online/fr-fr/Img/mfa_manage_methods.png)

### À propos des codes de récupération - situations d’urgence uniquement

Pour réduire le risque d’un scénario de verrouillage, nous vous recommandons (ainsi qu’à vos utilisateurs) d’ajouter l’option Codes de récupération en tant que sauvegarde après vous être inscrit à l’authentification multifacteur (MFA). Les codes de récupération, à utiliser uniquement dans des situations d’urgence, vous permettent de vous connecter à Tableau Cloud si vous n’avez pas accès à vos méthodes de vérification MFA habituelles. Si vous ajoutez l’option Codes de récupération, une liste de dix codes à usage unique est générée et vous pouvez les utiliser pour vous connecter à Tableau Cloud.

**Important :** 

- Étant donné que la liste des codes n’est pas accessible une fois que vous avez ajouté l’option Codes de récupération, copiez immédiatement ces codes et stockez-les dans un endroit sûr et sécurisé afin de les utiliser en cas d’urgence.
- Il n’est pas prévu que les codes de récupération servent de méthode de vérification principale. Ils doivent uniquement être utilisés à des fins de **sauvegarde** et dans des cas d’urgence lorsque vous n’avez pas accès à vos méthodes de vérification MFA habituelles.

### Récupérer l’accès au site après avoir été verrouillé

**Important :** nous vous recommandons vivement (ainsi qu’à vos utilisateurs) d’enregistrer l’option Codes de récupération pour éviter d’être verrouillé hors de votre site. Les codes de récupération ne doivent être utilisés que dans des situations d’urgence.

Si vous perdez toutes vos méthodes de vérification habituelles, vous devez réinitialiser vos méthodes de vérification MFA pour récupérer l’accès au site. Le processus de réinitialisation des méthodes de vérification MFA dépend de votre rôle et de votre appartenance à un ou plusieurs sites. Consultez le tableau ci-dessous pour déterminer les étapes suivantes.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Votre rôle</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisateur cible</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Adhésion au site cible</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Peut réinitialiser MFA&nbsp;?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Raison ou prochaines étapes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Administrateur de site</td><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Administrateur de site ou utilisateur du site</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Site unique</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oui</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réinitialisez les méthodes de vérification depuis la page <span class="uicontrol">Utilisateurs</span>. Pour plus d’informations, consultez <a href="#reset_verifiers" class="xref">Réinitialiser les méthodes de vérification</a> ci-dessous.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plusieurs sites, même locataire</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Les administrateurs de site ne peuvent pas réinitialiser les méthodes de vérification MFA pour les utilisateurs multi-sites. Seuls les administrateurs cloud TCM peuvent réinitialiser les méthodes de vérification pour les utilisateurs multi-sites. Pour en savoir plus, consultez la rubrique <a href="https://help.tableau.com/current/online/fr-fr/cloud_manager_auth.htm#reset_mfa" class="xref">Réinitialiser les méthodes de vérification</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plusieurs sites, différents locataires</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour des raisons de sécurité, les administrateurs de site ou les administrateurs cloud TCM ne peuvent pas réinitialiser les méthodes de vérification pour les utilisateurs sur plusieurs locataires. Pour plus d’informations, consultez <a href="#reset_verifiers_multi_tenant" class="xref">À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires</a> ci-dessous.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Administrateur de site unique sur le site</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vous-même</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Site unique</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Contactez votre responsable de compte Tableau. Pour plus d’informations, consultez <a href="#reset_verifiers_only_admin" class="xref">Récupérer l’accès au site en tant qu’administrateur de site unique</a> ci-dessous.</td></tr></tbody></table>

#### Réinitialiser les méthodes de vérification

Pour activer l’accès au site, réinitialisez les méthodes de vérification MFA avec Tableau à partir de la page Utilisateurs dans Tableau Cloud.

**Important :** pour des raisons de sécurité, un administrateur de site peut uniquement réinitialiser les méthodes de vérification d’un utilisateur appartenant à un seul site. Toutefois, si vous êtes également administrateur cloud, vous pouvez utiliser Tableau Cloud Manager (TCM) pour [réinitialiser les méthodes de vérification](https://help.tableau.com/current/online/fr-fr/cloud_manager_auth.htm#reset_mfa) des utilisateurs sur plusieurs sites. Si vous ne remplissez pas l’une de ces conditions, contactez l’assistance Tableau pour ouvrir une demande d’assistance et obtenir la réinitialisation de méthodes de vérification d’un utilisateur. Pour plus d’informations, consultez l’article de la Base de connaissances. [Comment obtenir une assistance dans l’Aide de Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).

1. Connectez-vous à Tableau Cloud en tant qu’administrateur de site.
2. Accédez à la page Utilisateurs et sélectionnez l’utilisateur qui doit récupérer l’accès au site.
3. Cliquez sur le menu Actions, puis sélectionnez Réinitialiser les vérificateurs MFA.
4. Dans la page de profil de l’utilisateur, cliquez sur l’onglet Paramètres, puis sur le bouton Réinitialiser les vérificateurs MFA.  
    **Remarque :** pour que le bouton Réinitialiser les vérificateurs MFA soit visible, la méthode d’authentification de l’utilisateur doit être définie sur Tableau avec MFA.
5. Une fois les méthodes de vérification MFA réinitialisées, contactez l’utilisateur et demandez-lui de suivre la procédure décrite dans [S’inscrire à l’authentification multifacteur](https://help.tableau.com/current/online/fr-fr/to_signin.htm#mfa_register_user) pour s’inscrire à nouveau à l’authentification multifacteur.

**Remarque :** pour réinitialiser les méthodes de vérification pour les utilisateurs sur plusieurs sites ou pour les utilisateurs de Tableau Cloud Manager (TCM), consultez [Réinitialiser les méthodes de vérification](https://help.tableau.com/current/online/fr-fr/cloud_manager_auth.htm#reset_mfa) pour les administrateurs cloud.

#### Récupérer l’accès au site en tant qu’administrateur de site unique

Si vous êtes le seul administrateur du site et que vous perdez toutes vos méthodes habituelles de vérification MFA avec Tableau, vous devez contacter votre responsable de compte Tableau.

Pour que vous récupériez l’accès à Tableau Cloud, Tableau doit confirmer manuellement votre identité, puis réinitialiser les méthodes de vérification. Pour garantir un processus fluide de récupération de compte, gardez les points suivants à l’esprit :

- Tableau peut utiliser les informations de votre profil TableauID (sur [Tableau.com](http://tableau.com/)) pour valider votre identité. Par conséquent, il est important de garder à jour les informations de votre profil, telles que votre numéro de téléphone. Pour plus d’informations sur la modification de votre profil TableauID, consultez [Modification de votre nom, titre ou adresse e-mail dans la communauté Tableau](https://community.tableau.com/s/changing-contact-information) sur le site de la communauté Tableau.
- Si vous bénéficiez de l’assistance Premium et que vous avez besoin d’assistance le week-end, vous pouvez déposer une demande d’assistance Tableau. Pour plus d’informations, consultez [Soumission d’un cas à l’aide du formulaire Web](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform?lang=fr-fr) dans la Base de connaissances Tableau.

Pour plus d’informations, consultez [Authentificateur de réinitialisation Tableau Cloud pour l’ID Tableau avec authentification multifacteur](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication?lang=fr-fr) dans la Base de connaissances de Tableau.

#### À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires

En tant que meilleure pratique de sécurité, vous devez contacter l’assistance Tableau pour réinitialiser les méthodes de vérification MFA avec Tableau pour les utilisateurs qui appartiennent à des sites sur plusieurs locataires.

Pour contacter l’assistance Tableau, suivez les étapes décrites dans l’article de la Base de connaissances [Comment obtenir une assistance dans l’Aide de Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).