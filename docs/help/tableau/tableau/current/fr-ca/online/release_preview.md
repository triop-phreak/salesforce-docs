---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4119bcde308467928eb28cc475c121d1909cacf129343aaf3f702fe6a96c27e6
title: À propos de la version préliminaire de Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/fr-ca/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62b1529f9da653edd5e63a9b58241800b91964d6647f0dfadbda328da2bac96f
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[Passer au contenu principal](#main-content)

# À propos de la version préliminaire de Tableau

Depuis avril 2025, [les administrateurs de nuage](https://help.tableau.com/current/online/fr-ca/cloud_manager_admin.htm) peuvent créer des sites en préversion afin d’évaluer les modifications fonctionnelles dans les versions majeures de Tableau Cloud avant qu’elles ne soient appliquées aux environnements de production. Cette rubrique décrit des scénarios dans lesquels la création d’un site en préversion est avantageux, par exemple pour les tests d’intégration, la conformité et la préparation des versions. Elle fournit également des instructions détaillées sur la façon de créer un site en préversion à l’aide de Tableau Cloud Manager (TCM).

**Remarque :** La version préliminaire est disponible pour les clients Tableau+ uniquement. Pour plus d’informations, consultez [À propos de Tableau+ Bundle](https://help.tableau.com/current/online/fr-ca/to_tab_plus_features.htm).

## Prise en main

Un site en préversion permet aux administrateurs et aux utilisateurs autorisés d’évaluer les nouvelles fonctionnalités et les modifications fonctionnelles avant les mises à niveau dans les environnements de production dans Tableau Cloud. Ces sites sont hébergés dans des environnements dédiés utilisant des versions préliminaires à distribution limitée et sont mis à jour séparément des sites Tableau Cloud standards. Chaque site en préversion que vous créez est comptabilisé dans les 50 sites qui vous sont accordés dans le cadre de votre édition Tableau+.

Pensez à créer un site en préversion dans les situations suivantes :

- **Tests d’intégration :** Testez vos configurations et intégrations uniques avec la prochaine version. Cela vous aidera à vous préparer aux changements à venir et à apporter les ajustements nécessaires avant qu’ils ne soient appliqués aux sites de production.
- **Conformité :** Assurez-vous que les pratiques et procédures d’analyse de votre organisation sont conformes aux normes réglementaires et aux politiques internes, telles que GxP et SOX.
- **Préparation des versions :** Comprenez les nouveautés et leur fonctionnement pour développer des plans de communication, de formation et d’adoption pour vos utilisateurs finaux.

## Communication relative aux versions

Les administrateurs de nuage et de site responsables des sites en préversion recevront des notifications dans la version préliminaire du produit sur le site en préversion deux semaines avant le lancement et une fois la mise à jour terminée. Les notifications incluent le calendrier de publication provisoire et un lien vers la documentation d’aide de Tableau Cloud.

Le déploiement de la version sur les sites en préversion est distinct du processus de distribution standard de Tableau. Les sites en préversion seront mis à jour avec les versions majeures au moins deux semaines avant les sites Tableau Cloud standards. Pour plus d’informations sur le calendrier de communication et la cadence de la maintenance de Tableau Cloud, consultez [Maintenance système Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_maintenance_schedule.htm).

## Créer un site en préversion

Comme pour les autres sites de votre locataire, les administrateurs de nuage peuvent créer un site en préversion à l’aide de Tableau Cloud Manager (TCM). Pour créer un site en préversion, suivez les instructions suivantes :

1. Connectez-vous à Tableau Cloud Manager en tant qu’administrateur de nuage.
2. Sur la page Sites, sélectionnez Nouveau site.
3. Dans la boîte de dialogue Nouveau site, accédez à Emplacement du site, puis sélectionnez un emplacement avec le préfixe « Version préliminaire » dans le menu déroulant. Par exemple, `Release Preview - US West - Oregon`.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/release_preview_site_location.png)
4. Remplissez les champs restants de la boîte de dialogue, puis sélectionnez Créer.

Pour plus d’informations sur la gestion des sites dans TCM, consultez [Ajouter, renommer, supprimer ou activer des sites](https://help.tableau.com/current/online/fr-ca/cloud_manager_sites.htm).

## Explorer les modifications apportées aux fonctionnalités avec Tableau Release Navigator

Vous pouvez utiliser le tableau de bord Tableau Release Navigator pour explorer les modifications déployées sur les sites en préversion. Les fonctionnalités incluses sont visibles dans le tableau de bord jusqu’à ce que les modifications soient appliquées aux environnements de production.

![](/tableau/current/fr-ca/online/fr-ca/Img/release_preview_navigator.png)

Pour voir les fonctionnalités incluses dans les sites en préversion, procédez comme suit :

1. Accédez aux [Notes de version de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/whatsnew_online.htm) et faites défiler jusqu’au tableau de bord Tableau Release Navigator. Notez que l’apparence de la table intégrée peut varier selon le niveau de zoom de votre navigateur. Pour obtenir une expérience de visualisation optimale, vous pouvez consulter le tableau de bord complet sur [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash).
2. Repérez \[Version préliminaire\] au début de la description de chaque élément pour voir les fonctionnalités disponibles sur votre site en préversion. Les mises à jour des versions préliminaires se trouvent dans le haut du tableau de bord.
3. Pour accéder à la documentation spécifique à une fonctionnalité, sélectionnez ou survolez la fonctionnalité. Une infobulle apparaîtra avec un lien vers la rubrique d’aide de Tableau Cloud.
    
    **Remarque :** Les liens vers la version préliminaire utilisent une URL temporaire, telle que `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`. Ces rubriques décrivent les fonctionnalités à venir et sont susceptibles de changer. Consultez la version actuelle de l’aide de Tableau pour les informations finales sur les fonctionnalités après les mises à niveau de production. Par exemple : `https://help.tableau.com/**current**/online/en-us/<feature_name>`.