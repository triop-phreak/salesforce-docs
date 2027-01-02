---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12a284ee98299816c9f7e737fc4842f4f6f37f5daf8002efad90374ecd0cca78
title: À propos de la version préliminaire de Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/fr-fr/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 442e4d93abebc849f67d3868c23387abeec57bccf5caacc59cf87d7bb848ce0d
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[Passer au contenu principal](#main-content)

# À propos de la version préliminaire de Tableau

À partir d’avril 2025, les [les administrateurs cloud](https://help.tableau.com/current/online/fr-fr/cloud_manager_admin.htm) pourront créer des sites de version préliminaire afin d’évaluer les modifications fonctionnelles apportées aux versions majeures de Tableau Cloud avant qu’elles ne soient appliquées aux environnements de production. Cette rubrique décrit les cas dans lesquels il est utile de créer un site de version préliminaire, par exemple pour les tests d’intégration, la conformité et la préparation à la mise en production. Elle fournit également des instructions détaillées sur la manière de créer un site de version préliminaire à l’aide de Tableau Cloud Manager (TCM).

**Remarque :** la version préliminaire est disponible pour les clients Tableau+ exclusivement. Pour plus d’informations, consultez [À propos de Tableau+ Bundle](https://help.tableau.com/current/online/fr-fr/to_tab_plus_features.htm).

## Prise en main

Un site de version préliminaire permet aux administrateurs et aux utilisateurs autorisés d’évaluer les nouvelles fonctionnalités et les modifications fonctionnelles avant les mises à niveau de production dans Tableau Cloud. Ces sites sont hébergés dans des environnements dédiés de versions préliminaires à fonctionnalités limitées et sont mis à jour séparément des sites Tableau Cloud standard. Chaque site de version préliminaire que vous créez est comptabilisé dans les 50 sites qui vous sont octroyés dans le cadre de votre édition Tableau+.

Envisagez de créer un site de version préliminaire dans les cas suivants :

- **Tests d’intégration :** testez vos configurations et intégrations uniques avec la version à venir. Vous pourrez ainsi vous préparer aux changements et apporter les ajustements nécessaires avant qu’ils ne soient appliqués aux sites de production.
- **Conformité :** assurez-vous que les pratiques et procédures d’analyse de votre organisation sont conformes aux normes réglementaires et aux politiques internes, telles que GxP et SOX.
- **Préparation à la mise en production :** comprenez les nouveautés et leur fonctionnement pour développer des plans de communication, de formation et d’adoption à l’intention de vos utilisateurs finaux.

## Communication relative aux versions

Les administrateurs cloud et les administrateurs de site des sites de version préliminaire recevront des notifications intégrées au produit sur le site de version préliminaire deux semaines avant le lancement et une fois la mise à jour terminée. Les notifications incluent le calendrier de publication provisoire des versions et un lien vers la documentation d’aide de Tableau Cloud.

Le déploiement de la version sur les sites de version préliminaire est distinct du processus Tableau standard de déploiement de version. Les sites de version préliminaire sont mis à jour avec les versions majeures au moins deux semaines avant les sites Tableau Cloud standard. Pour plus d’informations sur les communications relatives à la maintenance et au calendrier des versions de Tableau Cloud, consultez [Maintenance système de Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_maintenance_schedule.htm).

## Créer un site de version préliminaire

Comme pour les autres sites de votre locataire, les administrateurs clloud peuvent créer un site de version préliminaire via Tableau Cloud Manager (TCM). Pour créer un site de version préliminaire, procédez comme suit :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur Cloud.
2. Dans la page Sites, cliquez sur Nouveau site.
3. Dans la boîte de dialogue Nouveau site, accédez à Emplacement du site, puis sélectionnez un emplacement portant le préfixe « Release Preview » dans le menu déroulant. Par exemple : `Release Preview - US West - Oregon`.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/release_preview_site_location.png)
4. Renseignez les champs restants de la boîte de dialogue, puis sélectionnez Créer.

Pour plus d’informations sur la gestion des sites dans TCM, consultez [Ajouter, renommer, supprimer ou activer des sites](https://help.tableau.com/current/online/fr-fr/cloud_manager_sites.htm).

## Explorer les modifications apportées aux fonctionnalités avec Tableau Release Navigator

Vous pouvez utiliser le tableau de bord Tableau Release Navigator pour explorer les modifications déployées sur les sites de version préliminaire. Les fonctionnalités incluses sont visibles dans le tableau de bord jusqu’à ce que les modifications soient appliquées aux environnements de production.

![](/tableau/current/fr-fr/online/fr-fr/Img/release_preview_navigator.png)

Pour voir les fonctionnalités incluses dans les sites de version préliminaire, procédez comme suit :

1. Accédez aux [Notes de version de Tableau Cloud](https://help.tableau.com/current/online/fr-fr/whatsnew_online.htm) et faites défiler vers le bas jusqu’au tableau de bord Tableau Release Navigator. Gardez à l’esprit que le tableau intégré peut avoir un aspect différent selon le niveau de zoom de votre navigateur. Pour une expérience de visualisation optimale, vous pouvez consulter le tableau de bord complet sur [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash).
2. Recherchez \[Release Preview\] au début de la description de chaque élément pour voir les fonctionnalités disponibles sur votre site de version préliminaire. Les mises à jour des versions préliminaires se trouvent en haut du tableau de bord.
3. Pour accéder à la documentation spécifique à la fonctionnalité, vous pouvez la sélectionner ou la survoler. Une infobulle apparaît avec un lien vers la rubrique d’aide de Tableau Cloud.
    
    **Remarque :** les liens vers les versions préliminaires utilisent une URL temporaire, telle que `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`. Ces rubriques décrivent les fonctionnalités à venir et sont sujettes à modification. Consultez la version actuelle de l’aide de Tableau pour en savoir plus sur les fonctionnalités finales après les mises à niveau de production. Par exemple : `https://help.tableau.com/**current**/online/en-us/<feature_name>`.