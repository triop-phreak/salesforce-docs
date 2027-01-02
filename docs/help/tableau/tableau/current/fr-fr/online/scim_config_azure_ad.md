---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bcc37bf50260971c88538efa7436d7becd640fc0b74c4c299df60bc502995cd
title: Configurer SCIM avec Microsoft Entra ID
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/scim_config_azure_ad.md
canonical_url: https://help.tableau.com/current/online/fr-fr/scim_config_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c79ae749db1043b781bb3390732bb269ef9eb7d483a969f04a00ca2ae536a4fa
description: Configure SCIM user and group provisioning with Microsoft Entra ID.
---
[Passer au contenu principal](#main-content)

# Configurer SCIM avec Microsoft Entra ID

Vous pouvez configurer la gestion des utilisateurs via Microsoft Entra ID (également connu sous le nom Azure Active Directory (AD)), provisionner des groupes et attribuer des rôles sur le site Tableau Cloud.

Pendant que vous effectuez les étapes suivantes, il peut être utile d’avoir à portée la documentation Entra ID. Consultez le tutoriel [Configurer Tableau Cloud pour le provisionnement automatique d’utilisateurs](https://docs.microsoft.com/fr-fr/azure/active-directory/saas-apps/tableau-online-provisioning-tutorial).

**Remarques :**

- si vous avez déjà activé la mise en service pour votre application et que vous souhaitez effectuer une mise à jour pour utiliser le point de terminaison Tableau SCIM 2.0, consultez l’article de Microsoft [Mettre à jour une application Tableau Cloud](https://docs.microsoft.com/fr-fr/azure/active-directory/saas-apps/tableau-online-provisioning-tutorial#update-a-tableau-cloud-application-to-use-the-tableau-cloud-scim-20-endpoint). Si vous configurez le provisionnement pour une nouvelle instance de l’application Tableau Cloud, suivez les étapes ci-dessous.

- cette procédure concerne une application tierce et est susceptible de modification sans que nous en ayons connaissance. Si la procédure décrite ici ne correspond pas aux écrans affichés dans votre compte IdP, vous pouvez utiliser la rubrique générale [SCIM](https://help.tableau.com/current/online/fr-fr/scim_config_online.htm) ainsi que la documentation de l'IdP.
- Les étapes de configuration dans l’IdP peuvent se présenter dans un ordre différent de celui que vous voyez dans Tableau.

## Étape 1 : Effectuer les opérations de prérequis

La fonctionnalité SCIM exige que vous configuriez votre site pour la prise en charge de l’authentification unique (SSO) SAML, OIDC ou Google.

1. Si vous utilisez l’authentification SAML, effectuez les opérations de la section « Ajouter Tableau Cloud à vos applications Microsoft Entra ID » dans [Configurer SAML avec Microsoft Entra ID](https://help.tableau.com/current/online/fr-fr/saml_config_azure_ad.htm).
2. Si vous utilisez l’authentification OIDC, effectuez les opérations de la section [Configurer Tableau Cloud ou TCM pour OpenID Connect](https://help.tableau.com/current/online/fr-fr/openid_auth_server_config.htm).
3. Après avoir ajouté Tableau Cloud depuis Azure Marketplace, restez connecté à la fois au portail Entra et à Tableau Cloud, en affichant les pages suivantes :
    
    - Dans Tableau Cloud, page Paramètres > Authentification.
    - Dans le portail Entra, page de l’application Tableau Cloud > Provisionnement.

## Étape 2 : Activer la prise en charge SCIM

Suivez les étapes ci-après pour activer la prise en charge SCIM avec Microsoft Entra ID. Voir également [Remarques et limitations pour la prise en charge SCIM avec Azure Active Directory](#azure-ad-support-notes) ci-dessous.

**Remarque :** pour les étapes du portail Entra, assurez-vous que vous utilisez l’application Tableau Cloud de la galerie.

### Dans Tableau Cloud

1. Connectez-vous à votre site Tableau Cloud en tant qu’administrateur de site, et sélectionnez Paramètres > Authentification.
2. Procédez comme suit :
    
    1. Dans la page Authentification, sous System for Cross-domain Identity Management (SCIM), cliquez sur le bouton **Nouvelle configuration**.
    2. Dans la boîte de dialogue Nouvelle configuration SCIM, procédez comme suit :
        
        1. Entrez le nom de la configuration SCIM.
        2. Copiez l’URL de base à utiliser dans les paramètres SCIM de votre IdP.
        3. Dans le menu déroulant Authentification, sélectionnez la configuration d’authentification à associer à SCIM.
        4. Cliquez sur **Enregistrer**.
            
            **Remarque :** la section Jeton SCIM est alors remplie.
            
            ![Une nouvelle configuration SCIM](/tableau/current/fr-fr/online/fr-fr/Img/scim_config_new.png)
    3. Sous Jeton SCIM, procédez comme suit :
        
        1. Cliquez sur le bouton Nouveau secret.
        2. Dans la boîte de dialogue Nouveau secret, cliquez à nouveau sur le bouton Nouveau secret. Le secret que vous venez de générer s’affiche.
            
            ![](/tableau/current/fr-fr/online/fr-fr/Img/scim_config_newsecret_newsecret.png)
        3. Collez le secret et stockez-le dans un endroit sûr.
            
            **Important :**
            
            - Si vous fermez la configuration SCIM avant de pouvoir ajouter le secret aux paramètres SCIM de votre IdP, vous pouvez modifier la configuration SCIM mais vous devrez cliquer à nouveau sur Nouveau secret pour générer un nouveau secret.
            - Le secret est lié à l’utilisateur Administrateur de site Tableau qui a créé la configuration SCIM. Si le rôle sur le site de cet utilisateur change ou si l’utilisateur n’est plus membre du site, le secret cesse d’être valide. Dans ce cas, un autre administrateur de site peut générer un nouveau secret pour la configuration SCIM existante et l’ajouter aux paramètres SCIM de l’IdP ou créer une nouvelle configuration SCIM en veillant à ce que l’URL de base et le secret soient ajoutés aux paramètres SCIM de l’IdP.
            
            ![](/tableau/current/fr-fr/online/fr-fr/Img/scim_config_secret.png)
        4. Cliquez sur **Fermer**.

### Dans Microsoft Entra

1. Dans la page Provisionnement sur le portail Entra, procédez comme suit :
    
    - Pour Mode de provisionnement, sélectionnez Automatique.
    - Dans Méthode d’authentification, sélectionnez Authentification du porteur.
    - Dans URL du locataire, copiez et collez l’URL de base indiqué dans les paramètres Tableau Cloud SCIM.
    - Dans Jeton secret, copiez et collez le secret SCIM Tableau Cloud qui a été généré.
    
    ![Un écran de configuration avec des paramètres pour la de mise en service de Tableau Cloud.](/tableau/current/fr-fr/online/fr-fr/Img/scim-azure-ad-configure-provisioning.png)
2. Cliquez sur le bouton Tester la connexion pour vérifier que les informations d’identification fonctionnent comme prévu, puis cliquez sur Enregistrer.
3. Dans la sélection Mappages, vérifiez que les options Provisionner les groupes Microsoft Entra ID et Provisionner les utilisateurs Microsoft Entra ID sont activées.
    
    ![Une page de paramètres permettant de définir la manière dont les données doivent circuler entre Microsoft Entra ID et Tableau Cloud SCIM.](/tableau/current/fr-fr/online/fr-fr/Img/scim-azure-ad-mappings.png)
4. Sélectionnez Provisionner les groupes Microsoft Entra ID, et dans la page Mappage d’attributs, vérifiez les attributs synchronisés depuis Entra ID sur Tableau Cloud. Pour enregistrer les modifications, cliquez sur Enregistrer.
    
    ![Mappages d’attributs SCIM de Tableau Cloud vers l’attribut Microsoft Entra ID.](/tableau/current/fr-fr/online/fr-fr/Img/scim-azure-ad-groups.png)
5. Sélectionnez Provisionner les utilisateurs Microsoft Entra ID, et dans la page Mappage d’attributs, vérifiez les attributs synchronisés depuis Entra ID sur Tableau Cloud. Pour enregistrer les modifications, cliquez sur Enregistrer.
    
    ![Une table pour afficher les mappages d’attributs qui définissent la synchronisation.](/tableau/current/fr-fr/online/fr-fr/Img/scim-azure-ad-users.png)

## Étape 3 : Affecter des groupes à l’application Tableau Cloud

Procédez comme suit pour affecter des groupes à l’application Tableau Cloud de la galerie dans Microsoft Entra ID.

1. Depuis la page de l’application, sélectionnez Applications d’entreprise > Utilisateurs et groupes.
2. Cliquez sur Ajouter un utilisateur/groupe.
3. Dans la page Ajouter une affectation, sélectionnez un groupe et attribuez l’un des rôles de site suivants :
    
    - _Creator_
    - _Administrateur de site - Creator_
    - _Explorer_
    - _Administrateur de site - Explorer_
    - _Explorer (peut publier)_
    - _Viewer_
    - _Sans licence_
    
    **Remarque :** une erreur s’affiche si vous sélectionnez un rôle qui ne figure pas dans la liste ci-dessus. Pour en savoir plus sur les rôles sur le site, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_site_roles.htm).
4. Cliquez sur Attribuer.

### Créer des groupes pour les rôles sur le site

Un utilisateur peut être membre de plusieurs groupes dans Entra ID, mais il ne recevra le rôle sur le site le plus permissif que dans Tableau Cloud. Par exemple, si un utilisateur est membre de deux groupes avec les rôles sur le site Viewer et Creator, Tableau attribuera le rôle sur le site Creator.

Pour suivre les attributions de rôles, nous vous recommandons de créer des groupes spécifiques aux rôles dans Entra ID, tels que _« Tableau - Creator »_, _« Tableau - Explorer »_, etc. Vous pouvez ensuite utiliser les groupes pour provisionner rapidement de nouveaux utilisateurs pour le rôle correct dans Tableau Cloud.

Les rôles sur le site sont énumérés ci-dessous dans l’ordre, du plus permissif au moins permissif :

- Administrateur de site - Creator
- Administrateur de site - Explorer
- Creator
- Explorer (peut publier)
- Explorer
- Viewer

**Remarque :** les utilisateurs et leurs attributs doivent être gérés via Entra ID. Les modifications apportées au sein de Tableau Cloud directement peuvent entraîner un comportement inattendu et le remplacement de valeurs.

## Étape 4 : Provisionner les utilisateurs et les groupes

Une fois que vous avez activé la prise en charge SCIM et affecté des groupes à l’application Tableau Cloud dans Entra ID, l’étape suivante consiste à provisionner les utilisateurs sur votre site Tableau Cloud.

1. Dans la page Mise en service, développez la section Paramètres et définissez les groupes que vous souhaitez provisionner sur Tableau Cloud dans Étendue.
    
    ![Un menu de paramètres permettant d’accepter les notifications par e-mail en cas d’échec et d’établir les paramètres de synchronisation des utilisateurs et des groupes.](/tableau/current/fr-fr/online/fr-fr/Img/scim-azure-ad-enable.png)
    
    **Remarque :** le paramètre Entra ID « Synchroniser tous les utilisateurs et groupes » n’est pas pris en charge avec Tableau Cloud.
2. Modifiez l’État du provisionnement sur Activé.
3. Cliquez sur Enregistrer.

L’enregistrement lance la synchronisation initiale des groupes définis dans Étendue. La synchronisation a lieu toutes les 40 minutes environ tant que le service de provisionnement Entra ID s’exécute. Pour provisionner manuellement les utilisateurs en dehors de la planification, sélectionnez Provisionner à la demande. Pour plus d’informations sur le provisionnement à la demande, consultez l’article de Microsoft [Provisionnement à la demande dans Microsoft Entra ID](https://docs.microsoft.com/fr-fr/azure/active-directory/app-provisioning/provision-on-demand).

Une fois la mise en service terminée, vous devriez voir les groupes dans Entra ID sur la page Utilisateurs du site dans Tableau Cloud.

### Modifier l’authentification de l’utilisateur dans Tableau Cloud

Par défaut, le type d’authentification que vous avez associé au SCIM est attribué aux utilisateurs provisionnés. Pour modifier le type d’authentification des utilisateurs, suivez les étapes ci-dessous.

1. Dans Tableau Cloud, sélectionnez Utilisateurs.
2. Sur la page Utilisateurs du site, cochez les cases en regard des utilisateurs auxquels vous souhaitez assigner un type d’authentification.
3. Dans le menu Actions, sélectionnez Authentification.
4. Dans la boîte de dialogue Authentification, sélectionnez le type d’authentification préféré pour l’utilisateur.

Pour plus d’informations sur les différents types d’authentification dans Tableau Cloud, consultez [Authentification](https://help.tableau.com/current/online/fr-fr/security_auth.htm).

## Remarques sur la prise en charge SCIM avec Azure Active Directory

- Vous devez ajouter une application Tableau Cloud séparée pour chaque site que vous souhaitez gérer à l’aide de SCIM.
- Lorsqu’un utilisateur est désactivé dans l’application Tableau dans Azure AD ou qu’il est entièrement supprimé d’Azure AD, il est converti à un rôle sur le site Sans licence dans Tableau Cloud. Si l’utilisateur possède un contenu, vous devez d’abord réaffecter la propriété de ces ressources de contenu avant de pouvoir supprimer l’utilisateur manuellement dans Tableau Cloud.
- Depuis février 2024 (Tableau 2023.3), l’utilisation de SCIM avec [Attribuer une licence lors de la connexion](https://help.tableau.com/current/online/fr-fr/grant_role.htm) (GLSI) est prise en charge. GLSI requiert les éléments suivants :
    
    1\. Activation manuelle de l’option pour un groupe et sélection du rôle sur le site minimum pour les utilisateurs membres du groupe _directement_ dans Tableau Cloud. Il n’est pas possible de définir un groupe avec l’attribut GLSI dans Azure AD, mais vous pouvez définir l’attribut pour le groupe que vous avez provisionné depuis Azure AD dans Tableau Cloud.  
    2\. Provisionnement de l’utilisateur comme _sans licence_ depuis l’IdP.