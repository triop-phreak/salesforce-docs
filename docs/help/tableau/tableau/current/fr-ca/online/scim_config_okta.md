---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fe3f587b13e99a710a0d3dec4702bde1b618dbf1018af453e453686aa0f7873
title: Configurer SCIM avec Okta
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/scim_config_okta.md
canonical_url: https://help.tableau.com/current/online/fr-ca/scim_config_okta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d072b5d99403d1724204252e6110cbddcd5d8eaa6ce3524cd120b98d633596a
description: Configure SCIM user and group provisioning with Okta.
---
[Passer au contenu principal](#main-content)

# Configurer SCIM avec Okta

Vous pouvez configurer la gestion des utilisateurs via Okta, mettre en service des groupes et affecter des rôles sur le site Tableau Cloud. Si vous n’êtes pas encore familier avec les rôles sur le site Tableau et les fonctionnalités que chacun d’eux autorise, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-ca/users_site_roles.htm).

Remarques :

- cette procédure concerne une application tierce et est susceptible de modification à notre insu. Si la procédure décrite ici ne correspond pas aux écrans affichés dans votre compte IdP, vous pouvez utiliser la rubrique [SCIM](https://help.tableau.com/current/online/fr-ca/scim_config_online.htm) ainsi que la documentation de l’IdP.
- L’ordre des étapes de configuration du fournisseur d’identité peut être différent de ce qui apparaît dans Tableau.

## Étape 1 : Conditions préalables

La fonctionnalité SCIM nécessite de configurer votre site pour qu’il prenne en charge l’authentification unique (SSO) SAML, OIDC ou Google.

1. Si vous utilisez l’authentification SAML, remplissez les sections suivantes dans [Configuration de SAML avec Okta](https://help.tableau.com/current/online/fr-ca/saml_config_okta.htm) :
    
    - [Étape 1 : Prise en main](https://help.tableau.com/current/online/fr-ca/saml_config_okta.htm#enable-saml-online-site)
    - [Étape 3. Configurer « l’application Tableau Cloud » dans votre fournisseur d’identité](https://help.tableau.com/current/online/fr-ca/saml_config_okta.htm#add_cloud_to_okta)
2. Si vous utilisez l’authentification OIDC, remplissez [Configuration de Tableau Cloud ou TCM pour OpenID Connect](https://help.tableau.com/current/online/fr-ca/openid_auth_server_config.htm).
3. Après avoir terminé les étapes de ces deux sections, restez connecté à la fois à la console administrateur Okta et à Tableau Cloud, en affichant les pages suivantes :
    
    - Dans Tableau Cloud, page Paramètres > Authentification.
    - Dans la console administrateur Okta, Applications > Applications > Tableau Cloud > Provisionnement.

## Étape 2 : Activer la prise en charge de SCIM

Pour activer la prise en charge de SCIM avec Okta, procédez comme suit. Consultez également la section [Remarques pour la prise en charge SCIM avec Okta](#okta-support-notes) ci-dessous.

### Dans Tableau Cloud

1. Connectez-vous à votre site Tableau Cloud en tant qu’administrateur de site, et sélectionnez Paramètres > Authentification.
2. Procédez comme suit :
    
    1. Dans la page d’Authentification, sous Système de gestion d’identité interdomaine (SCIM), cliquez sur le bouton **Nouvelle configuration**.
    2. Dans la boîte de dialogue Nouvelle configuration SCIM, procédez comme suit :
        
        1. Entrez un nom pour la configuration SCIM.
        2. Copiez l’URL de base à utiliser dans les paramètres SCIM de votre fournisseur d’identité.
        3. Dans la liste déroulante Authentification, sélectionnez la configuration d’authentification à associer au SCIM.
        4. Cliquez sur **Enregistrer**.
            
            **Remarque :** La section Jeton SCIM est alors remplie.
            
            ![Une nouvelle configuration SCIM](/tableau/current/fr-ca/online/fr-ca/Img/scim_config_new.png)
    3. Sous Jeton SCIM, procédez comme suit :
        
        1. Cliquez sur le bouton Nouveau secret.
        2. Dans la boîte de dialogue Nouveau secret, cliquez à nouveau sur le bouton Nouveau secret. Un secret que vous venez de générer s’affiche.
            
            ![](/tableau/current/fr-ca/online/fr-ca/Img/scim_config_newsecret_newsecret.png)
        3. Copiez le secret et stockez-le dans un endroit sûr.
            
            **Important :**
            
            - Si vous fermez la configuration SCIM avant de pouvoir ajouter le secret aux paramètres SCIM de votre fournisseur d’identité, vous pouvez modifier la configuration SCIM, mais vous devrez cliquer à nouveau sur Nouveau secret pour générer un nouveau secret.
            - Le secret est lié à l’utilisateur administrateur de site Tableau qui a créé la configuration SCIM. Si le rôle sur le site de cet utilisateur change ou si l’utilisateur n’est plus membre du site, le secret devient non valide. Dans ce cas, un autre administrateur de site peut générer un nouveau secret pour la configuration SCIM existante et l’ajouter aux paramètres SCIM du fournisseur d’identité. De plus, il peut créer une nouvelle configuration SCIM en s’assurant d’ajouter l’URL de base et le secret aux paramètres SCIM du fournisseur d’identité.
            
            ![](/tableau/current/fr-ca/online/fr-ca/Img/scim_config_secret.png)
        4. Cliquez sur **Fermer**.

### Dans Okta

1. Dans la console administrateur Okta, procédez comme suit :
    
    1. Dans le volet de gauche, sélectionnez Application > Application, cliquez sur l’application Tableau Cloud, puis sur l’onglet Mise en service.
    2. Cliquez sur le bouton Activer l’intégration de l’API.
    3. Cochez la case Activer l’intégration de l’API et cliquez sur Enregistrer.
    4. Procédez comme suit :
        
        1. Pour API Token (Jeton d’API), collez le jeton secret Tableau Cloud SCIM que vous avez copié à l’étape précédente.
        2. Pour Base URL (URL de base), copiez et collez le paramètre Base URL affiché dans les paramètres SCIM Tableau Cloud.
2. Cliquez sur le bouton Tester les identifiants de l’API pour s’assurer que la configuration a été bien effectuée. Si la configuration a été effectuée correctement, le message « Tableau Cloud a été vérifié avec succès! » s’affiche.
3. Lorsque vous avez terminé, cliquez sur Enregistrer.

## Étape 3 : Affecter des groupes à l’application Tableau Cloud

Pour mettre en service des utilisateurs dans Tableau, nous vous recommandons de gérer les utilisateurs dans des groupes pour simplifier leur gestion dans Tableau.

Dans Okta, assignez des groupes à l’application Tableau Cloud afin de pouvoir mettre en service les utilisateurs dans Tableau Cloud. Plus précisément, deux groupes distincts sont nécessaires : un groupe affecté à l’onglet Affectation et un groupe affecté à l’onglet Groupe à déployer. Le groupe de l’onglet Affectations est utilisé pour créer des utilisateurs dans Tableau Cloud. Le groupe de l’onglet Groupe à déployer est utilisé pour créer le groupe et gérer les membres de groupes dans Tableau Cloud.

**Remarques :**

- Okta requiert que vous ayez un groupe dans l’onglet Affectations et un groupe dans l’onglet Groupe à déployer afin d’éviter une situation de concurrence. Pour plus d’informations, consultez [Affectations d’applications et déploiement de groupes](https://help.okta.com/fr-ca/content/topics/users-groups-profiles/app-assignments-group-push.htm) et [À propos du déploiement de groupes](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-about-group-push.htm) dans la documentation Okta.

- Les étapes de cette procédure supposent que vous avez déjà créé au moins deux groupes. Pour plus d’informations sur la création de groupes dans Okta, consultez [Créer un groupe](https://help.okta.com/fr-ca/content/topics/users-groups-profiles/usgp-groups-create.htm) dans la documentation Okta.

Vous pouvez utiliser la procédure ci-dessous pour ajouter un groupe et assigner le groupe à l’application Tableau Cloud.

1. Dans le volet de gauche, sélectionnez Application > Application, cliquez sur l’application Tableau Cloud, puis sur l’onglet Affectations.
2. Cliquez sur la liste déroulante Affecter et sélectionnez Affecter à des groupes.
3. Procédez comme suit :
    
    1. Sélectionnez le groupe concerné.
    2. Sélectionnez le rôle sur le site avec lequel vous souhaitez mettre en service les utilisateurs dans Tableau. Les options disponibles sont les suivantes :
        
        - Sans licence
        - Viewer
        - Explorer
        - Explorer (peut publier)
        - Creator
        - Administrateur de site - Explorer
        - Administrateur de site - Creator
4. Une fois terminé, cliquez sur le bouton Enregistrer et Retour.
5. Répétez les étapes 1 à 4 dans l’onglet Groupe à déployer, puis cliquez sur le bouton Terminé.

## Étape 4 : Activer la mise en service des groupes

Okta vous permet de déployer des groupes existants et leurs membres dans Tableau Cloud. Une fois qu’un groupe est déployé, vous pouvez gérer les membres du groupe dans Okta de manière à mettre automatiquement à jour le groupe correspondant dans Tableau Cloud. Avant de suivre ces étapes, nous vous conseillons de consulter les [Conditions préalables au déploiement de groupe](https://help.okta.com/fr-ca/content/topics/users-groups-profiles/usgp-group-push-prerequisites.htm) et la section [À propos du déploiement de groupe](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-about-group-push.htm) dans la documentation Okta.

**Important :** Après avoir activé le SCIM, les utilisateurs et leurs attributs doivent être gérés dans Okta. Les modifications effectuées directement dans Tableau Cloud peuvent entraîner un résultat inattendu et l’écrasement des valeurs.

La procédure suivante reprend là où vous vous êtes arrêté dans la section précédente et suppose que vous êtes connecté à la console administrateur Okta.

1. Dans le volet de gauche, sélectionnez **Application** > Application, cliquez sur l’application Tableau Cloud, puis cliquez sur l’onglet Groupes à déployer.
2. Cliquez sur le bouton Déployer des groupes, puis sélectionnez l’une des options suivantes dans le menu déroulant :

- Find groups by name : (Rechercher des groupes par nom) Sélectionnez cette option pour rechercher des groupes par nom.
- Find groups by rule : (Rechercher des groupes par règle) Sélectionnez cette option pour créer une règle de recherche qui envoie tous les groupes correspondant à la règle.

Vous pouvez désactiver le déploiement de groupes, dissocier les groupes envoyés ou envoyer les membres de groupes immédiatement en cliquant sur Active (Actif) ou Inactive (Inactif) dans la colonne Push Status (État du déploiement). Pour supprimer, désactiver ou activer plusieurs groupes, cliquez sur Bulk Edit (Modification en bloc). Pour plus d’informations, consultez [Activer le déploiement de groupes](https://help.okta.com/en/prod/Content/Topics/users-groups-profiles/usgp-enable-group-push.htm) dans la documentation Okta.

5. (Facultatif) Si vous déployez plusieurs groupes, cliquez sur le bouton Enregistrer et ajouter un autre et répétez l’étape précédente.
6. Lorsque vous avez terminé, cliquez sur Enregistrer.

## SCIM et Attribuer une licence lors de la connexion

Depuis février 2024 (Tableau 2023.3), vous pouvez utiliser le SCIM avec l’option [Attribuer une licence lors de la connexion](https://help.tableau.com/current/online/fr-ca/grant_role.htm) (GLSI) dans Okta.

L’utilisation de SCIM avec GLSI dans Okta nécessite les éléments suivants :

1. Dans Okta, l’ajout d’utilisateurs aux groupes dans les onglets Affectation et Groupe à déployer de l’application Tableau Cloud.
2. Dans Tableau Cloud, l’activation de l’option GLSI pour les groupes et la sélection d’un rôle minimum sur le site pour les utilisateurs qui sont membres des groupes.
    
    **Remarque :** Il est impossible de définir un groupe avec l’attribut GLSI dans Okta.
3. Les utilisateurs doivent être mis en service comme étant « Sans licence » dans Okta.

### Activer GLSI

Pour configurer et activer GLSI, consultez [Attribuer une licence lors de la connexion](https://help.tableau.com/current/online/fr-ca/grant_role.htm).

### Supprimer des utilisateurs SCIM avec GLSI

Vous devez d’abord supprimer les utilisateurs SCIM de leurs groupes compatibles GLSI dans Okta avant d’essayer de les désactiver dans Okta. Les utilisateurs désactivés passent au rôle « Sans licence » dans Tableau Cloud. Toutefois, les utilisateurs ne pourront pas obtenir le rôle « Sans licence » dans Tableau Cloud tant qu’ils ne sont pas membres d’un groupe compatible GLSI.

1. Dans Okta, supprimez d’abord l’utilisateur du groupe compatible GLSI de l’onglet Groupe à déployer.
2. Toujours dans Okta, mettez hors service l’utilisateur en le supprimant du groupe compatible GLSI de l’onglet Affectations ou en le supprimant dans Okta. Après cette opération, l’utilisateur passe au rôle « Sans licence » dans Tableau Cloud. La mise hors service d’un utilisateur dans Okta fait simplement basculer l’utilisateur au rôle « Sans licence » dans Tableau Cloud et ne supprime pas ce dernier.
    
    **Remarques :** 
    
    - Si vous souhaitez supprimer un utilisateur dans Okta, consultez [Désactiver et supprimer des comptes utilisateurs](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm) dans la documentation Okta.
    - Si vous souhaitez supprimer l’utilisateur SCIM dans Tableau Cloud (consultez la section [Supprimer des utilisateurs SCIM](#delete_scim_users) ci-dessous), vous devez supprimer manuellement l’utilisateur de Tableau Cloud.

Si vous rencontrez des problèmes, consultez l’article de connaissance [Erreur « Le rôle d’utilisateur n’a pas été mis à jour vers : Sans licence (errorCode=10079) » lors de la tentative de mise hors service des utilisateurs à travers le SCIM](https://help.salesforce.com/s/articleView?id=002186630&type=1).

#### À propos du groupe « Tous les utilisateurs » de Tableau Cloud

Si vous avez activé le groupe par défaut « Tous les utilisateurs » ainsi que l’option GLSI, vous ne pouvez pas mettre hors service des utilisateurs dans Okta. Par conséquent, les utilisateurs appartenant au groupe compatible GLSI ne pourront pas passer au rôle « Sans licence » dans Tableau Cloud. Pour supprimer des utilisateurs SCIM du groupe compatible GLSI « Tous les utilisateurs », vous devez supprimer manuellement les utilisateurs de Tableau Cloud.

**Remarque :** Si des utilisateurs sont associés à du contenu, vous devrez réattribuer la propriété du contenu à d’autres utilisateurs avant de pouvoir supprimer les utilisateurs.

### Supprimer des utilisateurs SCIM

La suppression des utilisateurs SCIM dans Okta les fait juste passer au rôle « Sans licence » mais ne les supprime pas dans Tableau Cloud. Si vous souhaitez supprimer des utilisateurs, vous devez supprimer manuellement les utilisateurs dans Tableau Cloud.

Pour plus d’informations sur la suppression des utilisateurs, consultez « Supprimer les utilisateurs d’un site » dans la rubrique [Afficher, gérer ou supprimer des utilisateurs](https://help.tableau.com/current/online/fr-ca/users_view.htm).

## Remarques pour la prise en charge SCIM avec Okta

- Dans les paramètres d’attribution des utilisateurs Okta, les valeurs de Nom d’utilisateur et Courriel principal doivent être identiques.
- Vous devez ajouter une application Tableau Cloud Okta séparée pour chaque site que vous souhaitez gérer à l’aide de SCIM.
- Si vous souhaitez migrer un site, vous devez reconfigurer la mise en service SCIM pour le nouveau site.
- Lors de la mise en service de nouveaux utilisateurs, les attributs de prénom et de nom dans Okta ne sont pas synchronisés sur Tableau Cloud. Les nouveaux utilisateurs peuvent définir ces champs lorsqu’ils se connectent à Tableau Cloud pour la première fois.
- Lorsqu’un utilisateur n’est plus affecté à l’application Tableau Cloud dans Okta ou lorsqu’il est entièrement désactivé ou supprimé d’Okta, l’utilisateur est converti en utilisateur ayant un rôle « Sans licence » sur le site Tableau Cloud. Si l’utilisateur possède du contenu, vous devez d’abord réaffecter la propriété de ces ressources de contenu avant de pouvoir manuellement supprimer l’utilisateur dans Tableau Cloud.
- Vous pouvez définir le rôle sur le site d’un utilisateur (tel que Creator, Explorer ou Viewer) dans Okta au niveau de l’utilisateur ou du groupe. Nous vous recommandons d’affecter le rôle sur le site au niveau du groupe. Si l’utilisateur se voit attribuer un rôle sur le site directement, ce rôle remplacera tous les paramètres de groupe.
- Un utilisateur peut appartenir à plusieurs groupes. Les groupes peuvent avoir différents rôles sur le site. Si un utilisateur est affecté à des groupes avec des rôles sur le site différents, il recevra le rôle sur le site le plus permissif dans Tableau Cloud. Par exemple, si vous choisissez Viewer et Creator, Tableau attribuera le rôle sur le site Creator.
    
    Les rôles sur le site sont énumérés ci-dessous dans l’ordre, du plus permissif au moins permissif :
    
    - Administrateur de site - Creator
    - Administrateur de site - Explorer
    - Creator
    - Explorer (peut publier)
    - Explorer
    - Viewer
- Vous pouvez mettre à jour l’attribut de rôle sur le site pour un utilisateur dans Okta et ce changement se propagera à Tableau Cloud. D’autres attributs, tels que Nom d’utilisateur et Courriel principal, ne peuvent pas être mis à jour. Pour modifier ces attributs, supprimez l’utilisateur, modifiez l’attribut, puis ajoutez l’utilisateur à nouveau.
- Depuis février 2024 (Tableau 2023.3), l’utilisation de SCIM avec l’option [Attribuer une licence lors de la connexion](https://help.tableau.com/current/online/fr-ca/grant_role.htm) (GLSI) est prise en charge. Pour plus d’informations, consultez la section [SCIM et Attribuer une licence lors de la connexion](#glsi) ci-dessus.