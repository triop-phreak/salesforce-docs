---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 874af29be8becec27dc23e0e43a0ec60da46b4b139eadb4aab959da47c416b04
title: SCIM
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/scim_config_online.md
canonical_url: https://help.tableau.com/current/online/fr-fr/scim_config_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3944863890a337b7009f706e4f0959f2fa7794ffe56554dc1df560b53a9c80b9
description: Configure SCIM provisioning of users and groups for Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# SCIM

System for Cross-domain Identity Management (SCIM) est un protocole qui normalise l’automatisation de la mise en service des utilisateurs et des groupes pour les applications cloud telles que Tableau Cloud. Tableau Cloud prend en charge SCIM, ce qui permet aux fournisseurs d’identité (IdP) de gérer les identités des utilisateurs de manière centralisée tout en simplifiant le processus de gestion des utilisateurs et des membres de groupes dans Tableau Cloud. L’IdP utilise SCIM pour s’assurer que l’accès est accordé et révoqué en temps opportun et que Tableau Cloud est synchronisé avec les affectations de mise en service dans l’IdP. Ce type d’intégration améliore la sécurité et réduit la charge de travail manuelle des administrateurs de site dans Tableau Cloud.

![Une illustration simple du fournisseur d’identité pour la liaison à SCIM et Tableau Cloud.](/tableau/current/fr-fr/online/fr-fr/Img/scim_provisioning.jpg)

Dans le diagramme ci-dessus, l’IdP _transmet par push_ les mises à jour à Tableau Online et contrôle la fréquence avec laquelle les points de terminaison SCIM de Tableau Cloud sont appelés pour s’assurer que les utilisateurs et les groupes sont correctement mis en miroir.

## Configuration spécifique à l’IdP

Les étapes décrites dans cette rubrique fournissent des informations de base que vous pouvez utiliser avec la documentation de votre IdP pour configurer SCIM pour votre site Tableau Cloud. Vous pouvez obtenir des étapes de configuration spécifiques à l’IdP pour les IdP suivants que nous prenons en charge :

- [Configurer SCIM avec Microsoft Entra ID](https://help.tableau.com/current/online/fr-fr/scim_config_azure_ad.htm)
- [Configurer SCIM avec Okta](https://help.tableau.com/current/online/fr-fr/scim_config_okta.htm)
- [Configurer SCIM avec OneLogin](https://help.tableau.com/current/online/fr-fr/scim_config_onelogin.htm)
- [Configurer SCIM avec PingFederate](https://help.tableau.com/current/online/fr-fr/scim_config_pingfederate.htm)

## Présentation de l’activation de la prise en charge SCIM

Passez en revue les étapes ci-après pour activer l’intégration de SCIM dans Tableau Cloud et votre IdP. Pour terminer ce processus, vous aurez également besoin de la documentation fournie par votre IdP. Cherchez des sujets traitant de la configuration ou de la définition d’un fournisseur de services en vue d’une activation SCIM.

**Remarques :**

- Une fois que SCIM est activé, les utilisateurs et leurs attributs doivent être gérés via l’IdP. Les modifications apportées au sein de Tableau Cloud directement peuvent entraîner un comportement inattendu et le remplacement de valeurs.
- À compter de janvier 2025 (Tableau 2024.3) :
    
    - Vous pouvez choisir la configuration d’authentification SAML à associer à SCIM. Par contre, une seule configuration d’authentification SAML peut prendre en charge SCIM sur un site.
    - La fonctionnalité SCIM n’est plus limitée à l’administrateur du site. En d’autres termes, tous les administrateurs de site ont la possibilité de configurer et de modifier SCIM.
- À compter de juin 2025 (Tableau 2025.2) :
    
    - Vous pouvez configurer une ou plusieurs configurations SCIM sur un site.
    - Vous pouvez ignorer le jeton SCIM généré par Tableau et utiliser à la place un jeton JWT généré en externe (à l’aide d’une application connectée à Tableau) pour prendre en charge les demandes SCIM dans Tableau Cloud.
- Depuis décembre 2025, vous pouvez automatiser le provisionnement des utilisateurs et des groupes à l’aide de l’[API Tableau SCIM](https://help.tableau.com/current/api/scim-api/fr-fr/index.html).
- Depuis février 2026 (Tableau 2026.1) : vous pouvez choisir l’authentification OIDC et Google à associer à SCIM.
- À compter de juin 2026 (Tableau 2026.2), les [domaines personnalisés](https://help.tableau.com/current/online/fr-fr/custom_domain.htm) sont pris en charge avec l’intégration SCIM.

### Étape 1 : Effectuer les opérations de prérequis

Pour activer l’intégration de SCIM avec votre site Tableau Cloud, vous devez satisfaire aux exigences suivantes :

- L’administrateur de site doit pouvoir accéder au site Tableau Cloud.
- Possibilité de modifier les paramètres de votre IdP pour Tableau Cloud.
- Votre site est déjà configuré pour prendre en charge l’authentification unique (SSO) SAML ou OIDC (ou Google). Si vous ne l’avez pas encore fait, consultez [Activer l’authentification SAML sur un site ou sur TCM](https://help.tableau.com/current/online/fr-fr/saml_config_site.htm) ou [Configurer Tableau Cloud ou TCM pour OpenID Connect](https://help.tableau.com/current/online/fr-fr/openid_auth_server_config.htm), puis suivez la documentation de votre IdP pour ajouter Tableau Cloud en tant qu’application.
- Éventuellement, si vous utilisez la génération et la gestion de jetons externes, vous disposez des options suivantes :
    
    1. Création et activation d’une application connectée à Tableau. Si vous ne l’avez pas fait, consultez [Utiliser les applications connectées à Tableau pour l’intégration d’applications](https://help.tableau.com/current/online/fr-fr/connected_apps.htm).
    2. Un JWT valide contenant les portées suivantes : `tableau:users:*` et `tableau:groups:*`

### Étape 2 : Activer la prise en charge SCIM

#### Dans Tableau Cloud, à l’aide d’un jeton généré par Tableau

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
3. Accédez aux paramètres SCIM de votre IdP et collez l’URL de base Tableau Cloud et le jeton SCIM dans les champs appropriés.

#### Dans Tableau Cloud, à l’aide d’un jeton externe

1. Connectez-vous à votre site Tableau Cloud en tant qu’administrateur de site, et sélectionnez Paramètres > Authentification.
2. Procédez comme suit :
    
    1. Sous System for Cross-domain Identity Management (SCIM), cliquez sur le bouton Nouvelle configuration.
    2. Dans la boîte de dialogue Nouvelle configuration SCIM, procédez comme suit :
        
        1. Entrez le nom de la configuration SCIM.
        2. Copiez l’URL de base à utiliser dans les paramètres SCIM de votre IdP.
        3. Dans le menu déroulant Authentification, sélectionnez la configuration d’authentification à associer à SCIM.
        4. Cliquez sur Enregistrer.
            
            **Remarque :** la section Jeton SCIM est alors renseignée, et vous pouvez l’ignorer en toute sécurité.
        5. Une fois que vous avez fini, cliquez sur Fermer.
3. Accédez aux paramètres SCIM de votre IdP et collez l’URL de base Tableau Cloud dans le champ approprié.

#### Dans l’IdP

Après avoir rempli les conditions préalables et activé SCIM dans Tableau Cloud, suivez les étapes décrites dans la documentation de votre IdP pour activer la prise en charge de SCIM auprès de votre fournisseur d’identité (IdP). Pour obtenir des conseils généraux sur des IdP spécifiques, consultez [Configuration spécifique à l’IdP](#idp_specific).

### Étape 3 : Provisionner les utilisateurs et les groupes

Suivez la documentation de votre IdP pour approvisionner les utilisateurs et les groupes après avoir activé la prise en charge SCIM. Pour obtenir des conseils généraux sur des IdP spécifiques, consultez [Configuration spécifique à l’IdP](#idp_specific).

Vous pouvez également automatiser le provisionnement des utilisateurs et des groupes à l’aide de l’[API Tableau SCIM](https://help.tableau.com/current/api/scim-api/fr-fr/index.html).

#### Attributs utilisateur pris en charge

Lorsque vous provisionnez des utilisateurs et des groupes via SCIM, Tableau Cloud prend en compte un ensemble d’attributs envoyés par l’IdP. Les autres attributs envoyés par l’IdP sont ignorés et ne sont ni stockés ni mis à jour dans Tableau.

| Action SCIM | Attributs pris en compte par Tableau |
| --- | --- |
| Créer un utilisateur | `userName`, `siteRoles` |
| Mettre à jour l’utilisateur | `siteRoles`, `active` (true ou false) |
| Créer un groupe | `displayName` |
| Mettre à jour le groupe | `displayName`, `members`, `minimumSiteRole` |

**Remarques :** 

- Sur Tableau Cloud, l’attribut `userName` est l’adresse e-mail. Cependant, l’attribut `emails` n’est pas pris en charge et est donc ignoré.
- Si `siteRoles` n’est pas inclus, l’utilisateur sera créé avec le rôle sur le site _Viewer_ dans Tableau.

## Remplacer un jeton SCIM généré par Tableau

Lorsque vous devez remplacer votre jeton SCIM généré par Tableau, suivez les étapes ci-dessous pour générer un nouveau secret pour la configuration SCIM existante.

**Remarque :** pour générer un nouveau jeton pour une configuration SCIM existante, vous devez être l’administrateur de site ayant créé la configuration SCIM.

1. Dans Tableau Cloud, accédez à Paramètres > Authentification.
2. Sous System for Cross-domain Identity Management (SCIM), à côté de la configuration SCIM, sélectionnez **Actions** > **Modifier la configuration**.
3. Sous Jeton SCIM, procédez comme suit :
    
    1. Cliquez sur le bouton Nouveau secret.
    2. Dans la boîte de dialogue Nouveau secret, cliquez à nouveau sur le bouton Nouveau secret. Le secret que vous venez de générer s’affiche.
    3. Collez le secret et stockez-le dans un endroit sûr.
        
        **Important :**
        
        - Si vous fermez la configuration SCIM avant de pouvoir ajouter le secret aux paramètres SCIM de votre IdP, vous pouvez modifier la configuration SCIM mais vous devrez cliquer à nouveau sur Nouveau secret pour générer un nouveau secret.
        - Le secret est lié à l’utilisateur Administrateur de site Tableau qui a créé la configuration SCIM. Si le rôle sur le site de cet utilisateur change ou si l’utilisateur n’est plus membre du site, le secret cesse d’être valide. Dans ce cas, un autre administrateur de site peut générer un nouveau secret pour la configuration SCIM existante et l’ajouter aux paramètres SCIM de l’IdP ou créer une nouvelle configuration SCIM en veillant à ce que l’URL de base et le secret soient ajoutés aux paramètres SCIM de l’IdP.

## Autres articles de cette section