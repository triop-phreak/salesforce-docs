---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41de74fb7e5af90dd605c4b6d2960d033c1e4f98cceb64e7f1d78a46112532a8
title: Guide de déploiement de Tableau Mobile
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9854fa36c39aba6188b3e9e5d6b701300646ab67273ecddb0cb2f604c07a981
description: Si vous êtes administrateur de Tableau, utilisez ce guide pour déployer l’application Tableau Mobile dans votre entreprise
---
[Passer au contenu principal](#main-content)

# Guide de déploiement de Tableau Mobile

Si vous êtes administrateur de Tableau, utilisez ce guide pour déployer l’application Tableau Mobile dans votre entreprise.

> [!TIP]
> 
> **Conseil:** pour afficher les fonctionnalités de l’application pour les utilisateurs, consultez [Présentation de Tableau Mobile](https://help.tableau.com/current/mobile/mobile-user/fr-ca/tableau_mobile_overview.htm).

## Avant le déploiement

Consultez [Caractéristiques techniques de Tableau Mobile](https://www.tableau.com/fr-ca/products/techspecs#mobile) pour voir les exigences du système d’exploitation et de la version Tableau.

Consultez [Problèmes connus de Tableau Mobile](https://www.tableau.com/fr-ca/support/known-issues) pour en savoir plus sur les problèmes ouverts et les problèmes récemment résolus.

## Déployer l’application sans gérer les appareils mobiles

Si votre entreprise ne gère pas les appareils ou applications mobiles, demandez à vos utilisateurs de télécharger Tableau Mobile directement sur leurs appareils mobiles depuis l’App Store ou Google Play:

- [Tableau Mobile pour iOS](https://itunes.apple.com/fr/app/tableau-mobile/id434633927) sur l’App Store
- [Tableau Mobile pour Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp&hl=fr&gl=US) sur Google Play

Lorsque des mises à jour de Tableau Mobile sont disponibles, elles sont gérées par le service de mise à jour de chaque appareil. Si vous souhaitez que les utilisateurs disposent toujours de la dernière version, demandez-leur d’activer les mises à jour automatiques des applications dans leurs paramètres système.

**Remarque :** Tableau Mobile n’est pas disponible dans l’App Store d’Apple en Chine continentale.

## Déployer l’application avec la gestion des appareils mobiles

Les solutions de gestion des appareils mobiles (MDM) contrôlent les appareils mobiles, ce qui permet aux administrateurs de surveiller, gérer et même supprimer à distance des applications et des données.

Pour que Tableau Mobile soit disponible pour vos utilisateurs depuis votre catalogue d’applications internes, ajoutez-le à votre système MDM en suivant les instructions ci-dessous:

- [Aide de VMWare Workspace ONE](https://docs.vmware.com/fr/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [Aide de MobileIron](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Aide de Citrix Endpoint Management](https://docs.citrix.com/fr-ca/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (anciennement XenMobile)
- [Aide de Microsoft Intune](https://docs.microsoft.com/fr-ca/mem/intune/apps/apps-add)

**Remarque:** bien que d’autres fournisseurs de MDM puissent travailler avec Tableau Mobile, ils ne sont pas testés ni pris en charge par Tableau Mobile.

## Déployer l’application avec la gestion des applications mobiles

Avec les solutions de gestion des applications mobiles (MAM), les administrateurs contrôlent et mettent à jour des applications spécifiques, sans toucher aux applications et données personnelles.

Pour que Tableau Mobile soit disponible pour vos utilisateurs depuis votre catalogue d’applications internes, suivez les instructions de votre système MAM et ajoutez les applications spécifiques à un fournisseur indiquées ci-dessous.

**L’application Tableau Mobile pour Workspace ONE sera retirée.**

Pour que vos utilisateurs puissent continuer à accéder à Tableau Mobile sans interruption, demandez-leur de télécharger l’application Tableau Mobile par défaut ou de déployer l’application Tableau Mobile pour Microsoft Intune. Lorsqu’elle sera retirée, l’application Tableau Mobile pour Workspace ONE sera supprimée de l’App Store. Les utilisateurs qui ont déjà installé l’application Tableau Mobile pour Workspace ONE continueront d’y avoir accès, mais le bon fonctionnement de l’application retirée n’est pas garanti.

| Système | Documentation | Applications |
| --- | --- | --- |
| BlackBerry UEM | [Aide de BlackBerry UEM](https://docs.blackberry.com/fr/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [Application Android pour BlackBerry](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry&hl=fr&gl=US)  
[Application iOS pour BlackBerry](https://apps.apple.com/fr/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Aide de Microsoft Intune](https://docs.microsoft.com/fr-ca/mem/intune/apps/apps-add) | [Application Android pour Intune](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune&hl=fr&gl=US)  
[Application iOS pour Intune](https://apps.apple.com/fr/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [Aide de VMWare Workspace ONE](https://docs.vmware.com/fr/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [Application iOS pour Workspace ONE](https://apps.apple.com/fr/app/tableau-mobile-workspace-one/id1367669730) |

Si vous utilisez Tableau Mobile pour BlackBerry ou Tableau Mobile pour Workspace ONE, encouragez vos utilisateurs à télécharger la dernière version de l’application. L’ancienne version (versions 19.225.1731 et antérieures) n’est plus prise en charge.

**Avis de non-responsabilité :** les instructions détaillées pour MDM et MAM sortent du cadre de la documentation et de l’assistance Tableau. Pour obtenir une aide supplémentaire, adressez-vous à votre fournisseur de MDM ou MAM.

## Configurer Tableau Mobile pour Intune avec Microsoft Entra ID

Comme l’a annoncé Microsoft Intune, [les applications iOS encapsulées et les applications iOS utilisant le SDK d’application Intune nécessiteront l’enregistrement d’applications dans Azure AD](https://learn.microsoft.com/en-us/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration). Tableau Mobile pour Intune doit être enregistré dans votre environnement Microsoft Entra ID (anciennement Azure Active Directory) au plus tard le 31 mars 2024. Pour cela, votre administrateur Microsoft Entra doit donner son consentement, au nom de l’entreprise, pour que Tableau Mobile pour Intune accède aux API qui communiquent avec les points de terminaison d’Intune. Ces API permettent à Tableau Mobile pour Intune de récupérer les stratégies de gestion des applications mobiles (MAM). Si vous n’y consentez pas, les utilisateurs ne pourront plus accéder à l’application Tableau Mobile pour Intune après le 31 mars 2024.

Pour les déploiements récents et existants de Tableau Mobile pour Intune, procédez comme suit pour donner le consentement.

1. Effectuez les étapes décrites dans l’Option A ou l’Option B pour donner le consentement.
    1. 1. En tant qu’administrateur de Microsoft Entra, entrez l’URL suivante, en remplaçant `{tenent_id}` par l’identifiant de votre entreprise. Vous trouverez cet identifiant dans les paramètres du locataire dans votre environnement Microsoft Entra.
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            L’`{client_id}` dans l’URL est l’ID d’application globale pour Tableau Mobile pour Intune : `898f300f-eef0-4d51-82df-f8e51b1c82a3`.
        2. ![Boîte de dialogue des autorisations Microsoft requises](/tableau/current/fr-ca/mobile/mobile-admin/fr-ca/Img/intune_ad_consent.png)
            
            Sur l’écran Autorisations requises, sélectionnez Accepter.
    2. 1. En tant qu’administrateur Microsoft Entra, téléchargez l’application [Tableau Mobile pour Intune](https://apps.apple.com/fr/app/tableau-mobile-for-intune/id1500089067) depuis la boutique d’applications iOS.
        2. Connectez-vous à l’application Tableau Mobile pour Intune.
        3. ![Boîte de dialogue des autorisations Microsoft requises](/tableau/current/fr-ca/mobile/mobile-admin/fr-ca/Img/intune_app_consent.png)
            
            Sur l’écran Autorisations requises, sélectionnez Consentement au nom de l’entreprise, puis cliquez sur Accepter.
2. Dans le centre d’administration Microsoft Entra, sélectionnez Applications d’entreprise > Tableau Mobile pour Intune > Autorisations. Veillez à donner le consentement pour Microsoft Graph et pour la solution de gestion des applications mobiles Microsoft.
    
    ![Autorisations Tableau Mobile pour Intune](/tableau/current/fr-ca/mobile/mobile-admin/fr-ca/Img/intune_permissions.png)
    
    Pour plus d’informations sur l’octroi du consentement, consultez les articles d’aide suivants de Microsoft Entra :
    
    - [Accorder le consentement administrateur à l’échelle du locataire à une application](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Consentement utilisateur et administrateur dans Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Affectez des utilisateurs et des groupes à l’application Tableau Mobile pour Intune et vérifiez que les utilisateurs que vous ajoutez possèdent une licence Intune valide. Suivez les instructions décrites dans l’article d’aide de Microsoft Entra : [Gérer l’affectation des utilisateurs et des groupes à une application](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal).
4. Pour valider l’enregistrement dans Microsoft Entra ID, définissez la clé de configuration de l’application `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` sur `true`. Pour plus d’informations sur l’utilisation des clés de configuration de l’application, consultez [Personnaliser Tableau Mobile avec AppConfig](https://help.tableau.com/current/mobile/mobile-admin/fr-ca/admin_mobile_ace.htm).
5. Affectez une stratégie de protection d’application à l’application Tableau Mobile pour Intune. Lorsque vous affectez la stratégie, sous Applications publiques, sélectionnez Tableau Mobile pour Intune pour cibler l’application spécifique. Pour savoir comment affecter des stratégies de protection d’application, consultez l’article d’aide de Microsoft Entra : [Comment créer et affecter des stratégies de protection d’application](https://learn.microsoft.com/en-us/mem/intune/apps/app-protection-policies).