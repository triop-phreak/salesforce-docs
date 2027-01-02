---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b31f34c708761739b5e90024d8cba9099440d7e2b34cf5897a24325b4e3604f
title: Authentification Tableau Cloud Manager
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/fr-ca/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73af85ce698280318aebfe8c3966ba5dd408c60eabdd513922818d5c31df7867
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[Passer au contenu principal](#main-content)

# Authentification Tableau Cloud Manager

L’authentification désigne les options de connexion des administrateur de nuage TCM à Tableau Cloud Manager (TCM) et leur mode d’accès après la connexion initiale. L’authentification vérifie l’identité d’un utilisateur.

TCM prend en charge plusieurs types d’authentification, que vous pouvez configurer sur la page **Paramètres**. Les étapes de configuration abordées dans cette rubrique concernent uniquement TCM. Les administrateurs de site configureront séparément l’authentification du site.

## Types d’authentification pris en charge

Tableau Cloud Manager (TCM) prend en charge les types d’authentification suivants :

- **SSO :** Si vous activez l’authentification externe sur TCM vous pouvez sélectionner les utilisateurs qui peuvent se connecter à l’aide de leurs identifiants externes et ceux qui doivent utiliser leurs identifiants Tableau. Vous pouvez autoriser l’utilisation de Tableau avec MFA et celle d’un fournisseur externe sur TCM, mais chaque utilisateur doit être configuré pour utiliser un type ou l’autre. Vous pouvez configurer les options d’authentification utilisateur sur la page Utilisateurs. Pour plus d’informations, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm).
    
    - **Google :** si votre organisation utilise des applications Google, vous pouvez autoriser TCM à utiliser des comptes Google pour l’authentification unique (SSO) avec MFA à l’aide d’OpenID Connect (OIDC). Lorsque vous activez l’authentification Google, les utilisateurs sont dirigés sur la page de connexion Google où ils entrent leurs identifiants stockés par Google.
    - **OpenID Connect (OIDC) :** Vous pouvez activer l’authentification SSO par l’intermédiaire de la couche d’identification générique OpenID Connect (OIDC). Pour ce faire, vous utilisez un fournisseur d’identité (IdP) tiers avec MFA et configurez le site pour établir une relation d’approbation avec l’IdP. Lorsque vous activez OIDC, les utilisateurs sont redirigés vers la page de connexion du fournisseur d’identités, où ils saisissent leurs identifiants SSO, qui sont déjà stockés sur le fournisseur d’identités. **Remarque :** L’activation de l’authentification OIDC pour TCM nécessite une configuration et une intégration d’application distinctes de celles de Tableau Cloud.
    - **Salesforce :** si votre organisation utilise Salesforce, vous pouvez autoriser TCM à utiliser des comptes Salesforce pour l’authentification unique (SSO) avec MFA à l’aide d’OpenID Connect(OIDC). Lorsque vous activez l’authentification Salesforce, les utilisateurs sont dirigés sur la page de connexion Salesforce où ils entrent leurs identifiants stockés et gérés dans Salesforce.
    - **Security Assertion Markup Language (SAML) :** Enfin, il est également possible d’utiliser l’authentification SSO par l’intermédiaire de SAML. Pour ce faire, vous utilisez un fournisseur d’identité (IdP) tiers avec MFA et configurez le site pour établir une relation d’approbation avec l’IdP. Lorsque vous activez SAML, les utilisateurs sont redirigés vers la page de connexion du fournisseur d’identités, où ils saisissent leurs identifiants SSO, qui sont déjà stockés sur le fournisseur d’identités. **Remarque :** L’activation de l’authentification SAML pour TCM nécessite une configuration et une intégration d’application distinctes de celles de Tableau Cloud.
- **Tableau avec MFA :** le type d’authentification intégré et par défaut. Les utilisateurs doivent fournir leur ID Tableau (nom d’utilisateur et mot de passe stockés dans TCM) ainsi qu’une méthode de vérification MFA, telle qu’une application d’authentification ou une clé de sécurité, pour confirmer l’identité d’un utilisateur. Pour plus d’informations au sujet des méthodes de MFA, consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_security_mfa.htm).

> [!IMPORTANT]
> 
> **Important :** outre les exigences d’authentification décrites ci-dessus, nous vous recommandons de dédier un compte d’administrateur de nuage qui soit toujours configuré pour **Tableau avec l’authentification MFA**. En cas de problème, un compte **Tableau avec MFA** dédié garantit que vous avez toujours accès à TCM.

## Exigences d’authentification

Quel que soit le type d’authentification que vous configurez, l’authentification multifacteur (MFA) est la méthode d’authentification par défaut et obligatoire lors de l’accès à TCM. La MFA garantit que les utilisateurs fournissent une preuve supplémentaire de leur identité en plus de leurs informations d’identification principales, améliorant ainsi considérablement la sécurité de la connexion et protégeant les données de votre organisation.

### Implémentation de la MFA

L’authentification multifacteur (MFA) est un processus de connexion en plusieurs étapes qui oblige les utilisateurs à fournir plus qu’un simple mot de passe pour accéder à leurs comptes. Vous pouvez procéder de l’une des deux manières suivantes :

- **Authentification unique (SSO) et MFA (méthode recommandée) :** pour satisfaire aux exigences de la MFA, activez la MFA auprès de Google, OIDC, Salesforce ou de votre fournisseur d’identité (IdP) SAML.
- **Tableau avec MFA (méthode alternative) :** si vous ne travaillez pas directement avec un IdP SSO, vous pouvez activer soit 1) une combinaison d’identifiants Tableau avec MFA stockés sur Tableau, soit 2) une méthode de vérification supplémentaire avant que les administrateurs de nuage puissent accéder à TCM. Nous recommandons également aux utilisateurs de configurer des codes de récupération comme méthode de vérification de sauvegarde, en cas d’urgence uniquement. Pour plus d’informations, consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_security_mfa.htm).

### Étape 1 : Configurer l’authentification pour Tableau Cloud Manager

Pour configurer l’authentification dans Tableau Cloud Manager (TCM), procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. Accédez à la page Paramètres.
3. Sous Types d’authentification, sélectionnez Activer une méthode d’authentification supplémentaire.
4. Dans le menu déroulant, sélectionnez votre type d’authentification préféré.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/tcm_auth_type.png)
5. Cliquez sur Enregistrer les modifications.

### Étape 2 : Attribuer l’authentification aux administrateurs de nuage

Après avoir configuré l’authentification TCM, vous pouvez attribuer la méthode d’authentification aux administrateurs de nuage sur la page Utilisateurs. Pour en savoir plus sur la modification d’autres informations utilisateur, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm).

Pour assigner l’authentification, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. Accédez à la page Utilisateurs et sélectionnez les utilisateurs à modifier.
    
    **Remarque :** Vous pouvez sélectionner jusqu’à 50 utilisateurs à la fois. Pour modifier plus de 50 utilisateurs, importez un fichier CSV contenant les modifications souhaitées. Pour plus d’informations sur la modification simultanée d’utilisateurs, consultez [Importer simultanément des utilisateurs](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm#bulk-import-users).
3. Sélectionnez Actions > Membre de site.
4. Sélectionnez une méthode d’authentification dans le menu déroulant Authentification pour Tableau Cloud Manager.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/tcm_auth_admin.png)
    
    **Remarque :** Si un type d’authentification autre que Tableau avec AMF a été configuré pour l’authentification TCM, TCM utilisera par défaut le type d’authentification qui n’est par définie par défaut lors de l’ajout d’un nouvel administrateur Tableau Cloud. Vous pouvez modifier cette configuration à tout moment dans le menu déroulant Authentification pour Tableau Cloud Manager de la boîte de dialogue Membre de site illustrée ci-dessus.
5. Cliquez sur Enregistrer.

## Gérer Tableau avec MFA

En tant qu’administrateur de nuage TCM, vous pouvez gérer vos méthodes de vérification Tableau avec la MFA dans TCM. Vous pouvez également réinitialiser les méthodes de vérification Tableau avec MFA pour les autres administrateurs et utilisateurs de nuage sur l’ensemble des sites du locataire.

### Gérer vos méthodes de vérification

Vous pouvez gérer vos méthodes de vérification Tableau avec MFA depuis la page Paramètres de Mon compte. Après avoir cliqué sur le lien Gérer les méthodes de vérification MFA, vous pouvez ajouter ou supprimer des méthodes de vérification supplémentaires, y compris l’ajout de codes de récupération.

**Important :** nous vous recommandons vivement d’enregistrer l’option Codes de récupération pour éviter d’être bloqué à l’extérieur de votre locataire. Les codes de récupération ne doivent être utilisés qu’en cas d’urgence.

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. En haut à droite de la page, cliquez sur votre profil et sélectionnez Paramètres de mon compte.
3. Sous Compte, cliquez sur Gérer les méthodes de vérification MFA.

![Une flèche courbée pointe vers une liste de méthodes de vérification.](/tableau/current/fr-ca/online/fr-ca/Img/mfa_manage_methods_tcm.png)

### Réinitialiser les méthodes de vérification

En tant qu’administrateur de nuage, vous êtes responsable des utilisateurs sur l’ensemble des sites du locataire. Dans le cadre de vos fonctions de gestion, vous pouvez réinitialiser les méthodes de vérification MFA pour les autres administrateurs de nuage, administrateurs de site et utilisateurs de site sur le locataire.

Si un utilisateur ne peut plus accéder au locataire ou au site, réinitialisez ses méthodes de vérification MFA dans Tableau pour lui redonner accès au site ou au locataire. Consultez le tableau ci-dessous pour déterminer les prochaines étapes.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Votre rôle</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilisateur visé</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Adhésion visée</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Peut réinitialiser la MFA?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Raison ou prochaines étapes</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Administrateur de nuage TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Administrateur de nuage TCM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Même locataire</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oui</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Réinitialisez les méthodes de vérification à partir de la page <span class="uicontrol">Utilisateurs</span> de TCM. Pour plus d’informations, consultez la rubrique <a href="#reset-mfa-users" class="xref">Réinitialiser les méthodes de vérification pour les utilisateurs de votre locataire</a> ci-dessous.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Différents locataires</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour des raisons de sécurité, les administrateurs de nuage ne peuvent pas réinitialiser les méthodes de vérification pour les utilisateurs multilocataires. Pour plus d’informations, consultez <a href="#reset-mfa-multi-tenant-users" class="xref">À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Administrateur de site ou utilisateur du site</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Un ou plusieurs sites, même locataire</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Oui</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Réinitialisez les méthodes de vérification à partir de la page <span class="uicontrol">Utilisateurs</span> de TCM. Pour plus d’informations, consultez la rubrique <a href="#reset-mfa-users" class="xref">Réinitialiser les méthodes de vérification pour les utilisateurs de votre locataire</a> ci-dessous.</p><p><b>Remarque&nbsp;:</b> Si vous réinitialisez la méthode de vérification pour un utilisateur de site qui est également un administrateur de nuage, ce processus réinitialise les méthodes de vérification MFA de Tableau pour les sites auxquels il appartient et pour TCM.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Plusieurs sites, différents locataires</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Pour des raisons de sécurité, les administrateurs de nuage ne peuvent pas réinitialiser les méthodes de vérification pour les utilisateurs multilocataires. Pour plus d’informations, consultez <a href="#reset-mfa-multi-tenant-users" class="xref">À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Seul administrateur de nuage TCM sur le locataire</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vous-même</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Locataire unique</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Non</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Contactez l’assistance Tableau. Pour contacter l’assistance Tableau, suivez les étapes décrites dans l’article de la base de connaissances&nbsp;: <a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">Comment soumettre une demande d’assistance dans l’aide de Salesforce</a>.</td></tr></tbody></table>

#### Réinitialiser les méthodes de vérification pour les utilisateurs de votre locataire

Vous pouvez réinitialiser les méthodes de vérification avec MFA de Tableau depuis la page Utilisateurs de TCM pour permettre aux administrateurs de nuage, aux administrateurs de site ou aux utilisateurs de site de récupérer l’accès à TCM et aux sites de votre locataire.

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. Accédez à la page Utilisateurs et sélectionnez l’utilisateur qui doit récupérer l’accès à TCM ou aux sites.
3. Dans le menu Actions, sélectionnez Réinitialiser les méthodes de vérification MFA.
4. Dans la boîte de dialogue Réinitialiser les méthodes de vérification MFA, cliquez sur le bouton Réinitialiser les méthodes de vérification MFA.
    
    **Remarques :**
    
    - À titre de rappel, l’option de réinitialisation des méthodes de vérification n’est disponible que si _l’une_ des conditions suivantes est remplie :
        
        - L’utilisateur appartient à un ou plusieurs sites sous le même locataire TCM.
        - L’administrateur de nuage appartient à un seul locataire TCM.
    - Si vous réinitialisez la méthode de vérification pour un utilisateur de site qui est également un administrateur de nuage, ce processus réinitialise Tableau avec des méthodes de vérification MFA pour les sites auxquels il appartient et pour TCM.

#### À propos de la réinitialisation des méthodes de vérification pour les utilisateurs sur plusieurs locataires

Par sécurité, nous vous recommandons de communiquer avec l’assistance Tableau pour réinitialiser la MFA avec les méthodes de vérification Tableau pour les administrateurs de nuage qui appartiennent à plusieurs locataires ou pour les utilisateurs qui appartiennent à des sites de plusieurs locataires.

Pour contacter l’assistance Tableau, suivez les étapes décrites dans l’article de la base de connaissances : [Comment soumettre une demande d’assistance dans l’aide de Salesforce](https://help.salesforce.com/s/articleView?id=000393090&type=1).

## Configurer l’authentification pour les sites Tableau Cloud

L’authentification de site est configurable uniquement par les administrateurs de site directement au niveau du site. Si vous êtes un administrateur de nuage, vous devez également posséder des droits d’administrateur de site pour modifier les paramètres d’authentification.

Pour modifier l’authentification du site, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. Accédez à la page Sites.
3. Cliquez sur l’icône de points de suspension (**...**) à côté du site que vous souhaitez modifier.
4. Dans le menu Actions, sélectionnez Type d’identification pour rediriger vers les paramètres d’authentification du site. Pour plus d’informations sur la configuration de l’authentification du site en tant qu’administrateur de site, consultez [Authentification](https://help.tableau.com/current/online/fr-ca/security_auth.htm).

Si vous n’êtes pas administrateur de site, une boîte de dialogue s’affiche avec des instructions sur la façon d’attribuer le rôle nécessaire. Vous devez être un administrateur de site avec le rôle Administrateur de site Explorer ou Administrateur de site Creator pour procéder à la configuration de l’authentification du site.

![](/tableau/current/fr-ca/online/fr-ca/Img/tcm_auth_site_permission.png)

### Attribuer une authentification utilisateur aux utilisateurs du site

En tant qu’administrateur de nuage, vous ne pouvez pas configurer directement les paramètres d’authentification du site. Toutefois, si plusieurs méthodes d’authentification sont configurées sur le site, vous pouvez modifier l’authentification d’un utilisateur sur un site sur la page Utilisateurs de Tableau Cloud Manager. Pour plus d’informations, consultez [Gérer l’adhésion au site des utilisateurs](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm#manage-site-membership).