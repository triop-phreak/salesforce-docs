---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2694f48cbb53ade1e5438fb710796169fad92b5802eaf1d775bf1a92b6a99460
title: Authentification Tableau Cloud Manager
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/fr-fr/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc98ddc72bee3a53bcb876575e4acf6269d910126350ca8fc81b4b79fd9d81ab
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[Passer au contenu principal](#main-content)

# Authentification Tableau Cloud Manager

L’authentification désigne les options de connexion des administrateurs cloud TCM à Tableau Cloud Manager (TCM) et les modalités d’accès après la connexion initiale. L’authentification vérifie l’identité d’un utilisateur.

TCM prend en charge plusieurs types d’authentification, que vous pouvez configurer dans la page **Paramètres**. Les étapes de configuration abordées dans cette rubrique sont limitées à TCM, étant donné que les administrateurs de site configurent l’authentification sur le site séparément.

## Types d’authentification pris en charge

Tableau Cloud Manager (TCM) prend en charge les types d’authentification suivants :

- **SSO :** si vous activez l’authentification externe sur TCM, vous pouvez sélectionner les utilisateurs dont vous souhaitez qu’ils puissent se connecter à l’aide d’identifiants externes et ceux qui doivent utiliser les identifiants Tableau. Vous pouvez autoriser Tableau avec MFA et un fournisseur externe sur TCM, mais chaque utilisateur doit être configuré pour utiliser un type ou l’autre. Vous pouvez configurer les options d’authentification utilisateur dans la page Utilisateurs. Pour plus d’informations, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_users.htm).
    
    - **Google :** si votre entreprise utilise des applications Google, vous pouvez activer TCM de manière à utiliser les comptes Google pour l’authentification unique (SSO) avec MFA en utilisant OpenID Connect (OIDC). Lorsque vous activez l’authentification Google, les utilisateurs sont dirigés vers la page de connexion Google où ils entrent leurs identifiants stockés par Google.
    - **OpenID Connect (OIDC) :** vous pouvez activer SSO via OIDC générique. Pour cela, vous utilisez un fournisseur d’identité tiers (IdP) avec MFA et vous configurez le site de manière à établir une relation de confiance avec l’IdP. Lorsque vous activez OIDC, les utilisateurs sont redirigés vers la page de connexion de l’IdP, où ils saisissent leurs informations d’identification SSO, qui sont déjà stockées sur l’IdP. **Remarque :** l’activation de l’authentification OIDC pour TCM nécessite une configuration et une intégration d’application distinctes de Tableau Cloud.
    - **Salesforce :** si votre entreprise utilise Salesforce, vous pouvez activer TCM de manière à utiliser les comptes Salesforce pour l’authentification unique (SSO) avec MFA en utilisant OpenID Connect (OIDC). Lorsque vous activez l’authentification Salesforce, les utilisateurs sont dirigés sur la page de connexion Salesforce où ils entrent leurs informations d’identification stockées et gérées dans Salesforce.
    - **Security Assertion Markup Language (SAML) :** enfin, SAML constitue une autre manière d’utiliser SSO. Pour cela, vous utilisez un fournisseur d’identité tiers (IdP) avec MFA et vous configurez le site de manière à établir une relation de confiance avec l’IdP. Lorsque vous activez SAML, les utilisateurs sont redirigés vers la page de connexion de l’IdP, où ils saisissent leurs informations d’identification SSO, qui sont déjà stockées sur l’IdP. **Remarque :** l’activation de l’authentification SAML pour TCM nécessite une configuration et une intégration d’application distinctes de Tableau Cloud.
- **Tableau avec MFA :** il s’agit du type d’authentification intégré et activé par défaut. Les utilisateurs doivent fournir leur TableauID (nom d’utilisateur et d’un mot de passe stockés dans TCM) et une méthode de vérification MFA, telle qu’une application d’authentification ou une clé de sécurité, pour confirmer l’identité d’un utilisateur. Pour plus d’informations sur les méthodes MFA prises en charge, consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_security_mfa.htm).

> [!IMPORTANT]
> 
> **Important :** outre les exigences d’authentification décrites ci-dessus, nous vous recommandons de dédier un compte d’administrateur Cloud configuré pour l’authentification **Tableau avec MFA**. En cas de problème, un compte **Tableau avec MFA** dédié garantit que vous aurez toujours accès à TCM.

## Exigences d’authentification

Quel que soit le type d’authentification que vous configurez, l’authentification multifacteur (MFA) est la méthode d’authentification par défaut et obligatoire pour l’accès à TCM. L’authentification multifacteur garantit que les utilisateurs fournissent une méthode de vérification supplémentaire au-delà de leurs informations d’identification principales, renforçant ainsi considérablement la sécurité de connexion et protégeant les données de votre organisation.

### Implémentation de l’authentification multifacteur

L’authentification multifacteur (MFA) est un processus de connexion en plusieurs étapes qui oblige les utilisateurs à fournir plus qu’un simple mot de passe pour accéder à leurs comptes. Vous pouvez procéder de l’une des deux manières suivantes :

- **Authentification unique (SSO) et MFA (méthode recommandée) :** pour satisfaire à l’exigence MFA, activez l’authentification unique auprès de votre fournisseur d’identité (IdP) Google, OIDC, Salesforce ou SAML.
- **Tableau avec MFA (méthode alternative) :** si vous ne travaillez pas directement avec un IdP SSO, vous pouvez activer à la place la combinaison suivante : 1) Identifiants Tableau avec MFA, qui sont stockés auprès de Tableau et 2) Méthode de vérification supplémentaire pour permettre aux administrateurs Cloud d’accéder à TCM. Nous recommandons également aux utilisateurs de configurer des codes de récupération comme méthode de vérification de sauvegarde pour les cas d’urgence uniquement. Pour plus d’informations, consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_security_mfa.htm).

### Étape 1 : Configurer l’authentification pour Tableau Cloud Manager

Pour configurer l’authentification dans Tableau Cloud Manager (TCM), procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. Accédez à la page Paramètres.
3. Sous Types d’authentification, sélectionnez Activer une méthode d’authentification supplémentaire.
4. Dans le menu déroulant, sélectionnez votre type d’authentification préféré.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/tcm_auth_type.png)
5. Cliquez sur Enregistrer les modifications.

### Étape 2 : Attribuer l’authentification aux administrateurs Cloud

Après avoir configuré l’authentification TCM, vous pouvez attribuer la méthode d’authentification aux administrateurs Cloud sur la page Utilisateurs. Pour plus d’informations sur la modification d’autres détails utilisateur, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_users.htm).

Pour attribuer l’authentification, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. Accédez à la page Utilisateurs et sélectionnez les utilisateurs à modifier.
    
    **Remarque :** vous pouvez sélectionner jusqu’à 50 utilisateurs à la fois. Pour modifier plus de 50 utilisateurs, importez un fichier CSV contenant les modifications souhaitées. Pour plus d’informations sur la modification groupée d’utilisateurs, consultez [Importer des utilisateurs en bloc](https://help.tableau.com/current/online/fr-fr/cloud_manager_users.htm#bulk-import-users).
3. Sélectionnez Actions > Adhésion au site.
4. Sélectionnez une méthode d’authentification dans le menu déroulant Authentification pour Tableau Cloud Manager.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/tcm_auth_admin.png)
    
    **Remarque :** si un type d’authentification autre que Tableau avec MFA a été configuré pour l’authentification TCM, TCM utilisera par défaut le type d’authentification non par défaut lors de l’ajout d’un nouvel administrateur Tableau Cloud. Vous pouvez modifier ce paramètre à tout moment dans le menu déroulant Authentification pour Tableau Cloud Manager de la boîte de dialogue Membre de site illustrée ci-dessus.
5. Cliquez sur Enregistrer.

## Gérer Tableau avec MFA

En tant qu’administrateur cloud TCM, vous pouvez gérer vos méthodes de vérification de Tableau avec MFA dans TCM et les réinitialiser pour les autres administrateurs cloud et les utilisateurs sur les différents sites du locataire.

### Gérer vos méthodes de vérification

Vous pouvez gérer vos méthodes de vérification Tableau avec MFA depuis la page Paramètres de Mon compte. Après avoir cliqué sur le lien Gérer les méthodes de vérification MFA, vous pouvez ajouter ou supprimer des méthodes de vérification supplémentaires, y compris ajouter des codes de récupération.

**Important :** nous vous recommandons vivement d’enregistrer l’option Codes de récupération pour éviter que votre accès au locataire soit verrouillé. Les codes de récupération ne doivent être utilisés que dans des situations d’urgence.

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. En haut à droite de la page, cliquez sur votre profil, puis sélectionnez Paramètres de Mon compte.
3. Sous Compte, cliquez sur Gérer les méthodes de vérification MFA.

![Une flèche courbée pointe vers une liste de méthodes de vérification.](/tableau/current/fr-fr/online/fr-fr/Img/mfa_manage_methods_tcm.png)

### Réinitialiser les méthodes de vérification

En tant qu’administrateur cloud, vous êtes responsable des utilisateurs sur l’ensemble des sites du locataire. Dans le cadre de vos fonctionnalités de gestion, vous pouvez réinitialiser les méthodes de vérification MFA pour les autres administrateurs cloud, administrateurs de site et utilisateurs de site sur le locataire.

Si un utilisateur est verrouillé hors du locataire ou du site, réinitialisez ses méthodes de vérification Tableau avec MFA pour permettre à nouveau l’accès au site ou au locataire. Consultez le tableau ci-dessous pour déterminer les étapes suivantes.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Votre rôle</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisateur cible</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Adhésion cible</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Peut réinitialiser MFA&nbsp;?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Raison ou prochaines étapes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Administrateur cloud TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Administrateur cloud TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Même locataire</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oui</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réinitialisez les méthodes de vérification depuis la page <span class="uicontrol">Utilisateurs</span> de TCM. Pour plus d’informations, consultez <a href="#reset-mfa-users" class="xref">Réinitialiser les méthodes de vérification pour les utilisateurs de votre locataire</a> ci-dessous.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Différents locataires</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour des raisons de sécurité, les administrateurs cloud ne peuvent pas réinitialiser les méthodes de vérification pour les utilisateurs multi-locataires. Pour plus d’informations, consultez <a href="#reset-mfa-multi-tenant-users" class="xref">À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Administrateur de site ou utilisateur du site</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Un site ou plusieurs sites, même locataire</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oui</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Réinitialisez les méthodes de vérification depuis la page <span class="uicontrol">Utilisateurs</span> de TCM. Pour plus d’informations, consultez <a href="#reset-mfa-users" class="xref">Réinitialiser les méthodes de vérification pour les utilisateurs de votre locataire</a> ci-dessous.</p><p><b>Remarque&nbsp;:</b> si vous réinitialisez la méthode de vérification pour un utilisateur au niveau du site qui est également un administrateur cloud, ce processus réinitialise les méthodes de vérification Tableau avec MFA pour les sites auxquels il appartient et TCM.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plusieurs sites, différents locataires</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour des raisons de sécurité, les administrateurs cloud ne peuvent pas réinitialiser les méthodes de vérification pour les utilisateurs multi-locataires. Pour plus d’informations, consultez <a href="#reset-mfa-multi-tenant-users" class="xref">À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Administrateur cloud TCM unique sur le locataire</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vous-même</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Locataire unique</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Contactez l’assistance Tableau. Pour contacter l’assistance Tableau, suivez les étapes décrites dans l’article de la Base de connaissances <a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">Comment obtenir une assistance dans l’Aide de Salesforce</a>.</td></tr></tbody></table>

#### Réinitialiser les méthodes de vérification pour les utilisateurs de votre locataire

Vous pouvez réinitialiser les méthodes de vérification Tableau avec MFA depuis la page Utilisateurs de TCM pour permettre aux administrateurs cloud, aux administrateurs de site ou aux utilisateurs de site de récupérer l’accès à TCM et aux sites sur votre locataire.

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. Accédez à la page Utilisateurs et sélectionnez l’utilisateur qui doit récupérer l’accès à TCM ou aux sites.
3. Dans le menu Actions, sélectionnez Réinitialiser les vérificateurs MFA.
4. Dans la boîte de dialogue Réinitialiser les vérificateurs MFA, cliquez sur le bouton Réinitialiser les vérificateurs MFA.
    
    **Remarques :**
    
    - nous vous rappelons que l’option de réinitialisation des méthodes de vérification est disponible uniquement lorsque _l’une_ des conditions suivantes est remplie :
        
        - L’utilisateur appartient à un ou plusieurs sites sous le même locataire TCM.
        - L’administrateur cloud appartient à un seul locataire TCM.
    - Si vous réinitialisez la méthode de vérification pour un utilisateur au niveau du site qui est également un administrateur cloud, ce processus réinitialise les méthodes de vérification Tableau avec MFA pour les sites auxquels il appartient et TCM.

#### À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires

En tant que meilleure pratique de sécurité, vous devez contacter l’assistance Tableau pour réinitialiser les méthodes de vérification de l’authentification MFA avec Tableau pour les administrateurs cloud qui appartiennent à plusieurs locataires ou pour les utilisateurs qui appartiennent à des sites sur plusieurs locataires.

Pour contacter l’assistance Tableau, suivez les étapes décrites dans l’article de la Base de connaissances [Comment obtenir une assistance dans l’Aide de Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).

## Configurer l’authentification pour les sites Tableau Cloud

L’authentification du site ne peut être configurée que par les administrateurs de site directement au niveau du site. Si vous êtes un administrateur cloud, vous devez également disposer des privilèges d’administrateur de site pour modifier les paramètres d’authentification.

Pour modifier l’authentification sur le site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. Accédez à la page Sites.
3. Cliquez sur l’icône des points de suspension (**...**) en regard du site que vous souhaitez modifier.
4. Dans le menu Actions, sélectionnez Type d’identification pour rediriger vers les paramètres d’authentification du site. Pour plus d’informations sur la configuration de l’authentification du site en tant qu’administrateur de site, consultez [Authentification](https://help.tableau.com/current/online/fr-fr/security_auth.htm).

Si vous n’êtes pas administrateur de site, une boîte de dialogue s’affiche avec des instructions sur la façon d’attribuer le rôle nécessaire. Vous devez être un administrateur de site avec le rôle Administrateur de site - Explorer ou Administrateur de site - Creator pour pouvoir configurer l’authentification sur le site.

![](/tableau/current/fr-fr/online/fr-fr/Img/tcm_auth_site_permission.png)

### Attribuer une authentification utilisateur aux utilisateurs du site

En tant qu’administrateur Cloud, vous ne pouvez pas configurer directement les paramètres d’authentification sur le site. Toutefois, si plusieurs méthodes d’authentification sont configurées sur le site, vous pouvez modifier l’authentification d’un utilisateur sur un site dans la page Utilisateurs de Tableau Cloud Manager. Pour plus d’informations, consultez [Gérer l’adhésion au site des utilisateurs](https://help.tableau.com/current/online/fr-fr/cloud_manager_users.htm#manage-site-membership).