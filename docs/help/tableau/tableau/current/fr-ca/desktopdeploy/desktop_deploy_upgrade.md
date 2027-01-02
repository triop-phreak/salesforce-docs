---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c5760650c45ef3ed50857c5c2624ca7a348fe9a53cc662aeb3560fad695cc36
title: Mettre à niveau Tableau Desktop et Tableau Prep Builder
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/desktopdeploy/desktop_deploy_upgrade.md
canonical_url: https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40a913d81357ea1bd756eb781e7cd9125336c0151c1e639a880e0a5e27ef0624
description: Upgrade Tableau Desktop and Prep Builder to the latest release, with pre-upgrade considerations.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Mettre à niveau Tableau Desktop et Tableau Prep Builder

Tableau publie régulièrement de nouvelles versions de Tableau Desktop, Tableau Prep Builder et Tableau Desktop Public Edition. Pour bénéficier des nouvelles fonctionnalités ainsi que des autres améliorations, mettez à niveau à la version la plus récente.

**Remarque :** Utilisez [Explorateur de versions Tableau](https://public.tableau.com/shared/95CCGMKNH?:display_count=n&:origin=viz_share_link) pour rechercher des fonctionnalités dans Tableau Desktop, Server et Prep, ou pour afficher une liste complète des fonctionnalités lorsque vous comparez votre version actuelle de Tableau à une version ultérieure.

## Avant la mise à niveau

- **Y a-t-il des utilisateurs avancés dans votre organisation?** Si oui, ils devraient installer et tester la nouvelle version avant la base d’utilisateurs. Tableau teste chaque nouvelle version de manière approfondie, mais chaque environnement est unique et il est conseillé de prévoir une phase de rodage.
- **Votre organisation utilise-t-elle aussi Tableau Server?** Vous pouvez rencontrer des problèmes de compatibilité lorsque vous essayez de partager des fichiers entre différentes versions de Tableau Desktop et entre Tableau Desktop, Tableau Server et Tableau Cloud. Assurez-vous que la version de Tableau Desktop que vous installez ainsi que les mises à jour suivantes sont compatibles avec la version de Tableau Server utilisée. Par exemple, vous ne pouvez pas publier sur Tableau Server à partir de Tableau Desktop si votre version de Tableau Desktop est plus récente que votre version de Tableau Server. Pour plus d’informations, consultez la section [Compatibilité des versions de Tableau](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_version_compat_top.htm).
- **Votre organisation est-elle prête à mettre à niveau tous les classeurs?** Après l’installation d’une mise à niveau majeure, tout classeur existant que vous ouvrez puis enregistrez dans la version plus récente est mis à niveau. Après cela, ces classeurs (ainsi que tout nouveau classeur que vous créez à l’aide de la nouvelle version) ne peuvent pas être ouverts avec une version plus ancienne de Tableau Desktop à moins que vous ne rétrogradiez le classeur. Pour plus d’informations sur la compatibilité des versions et la rétrogradation des classeurs, consultez la section [Recherche et résolution des problèmes de compatibilité](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_compatibility.htm).
- **Tableau Desktop est-il configuré pour installer la dernière version de maintenance?** Par défaut, Tableau Desktop est configuré pour installer automatiquement la dernière mise à niveau de maintenance (par exemple, 2025.3.3) pour vous, sauf si cette fonctionnalité a été désactivée par l’administrateur.
- **Souhaitez-vous conserver les anciennes versions?** Plusieurs versions de Tableau Desktop et Tableau Prep Builder peuvent être installées côte à côte. Les éléments installés qui sont partagés par chaque version, tels que les actions de types de fichiers, les entrées de registre, etc., ne sont pas classés par version, ils sont donc affectés à la dernière version du produit qui a été installée. Vous ne pouvez installer qu’une seule version de Tableau Desktop Public Edition à la fois.
- **Voulez-vous installer la version de maintenance ou de mise à niveau la plus récente?** Les produits Tableau ne sont pas toujours lancés au même moment. Lorsque vous installez une nouvelle version de Tableau Desktop, assurez-vous qu’elle est compatible avec Tableau Server. Pour plus d’informations, consultez la section [Compatibilité des versions de Tableau](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_version_compat_top.htm#versionDiff)

Pour mettre à niveau :

- Pour Tableau Desktop et Tableau Prep Builder, téléchargez la version de maintenance ou de mise à niveau. Accédez à la page [Téléchargements](http://www.tableau.com/fr-ca/support/esdalt) pour voir les dernières versions.
- Pour Tableau Desktop Public Edition, accédez à [Tableau Public](https://www.tableau.com/fr-ca/products/public/download) pour trouver le dernier programme d’installation.
- Suivez les instructions d’installation dans les sections [Installer depuis l’interface utilisateur](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_download_and_install.htm) et [Installer depuis la ligne de commande](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm).
- Pour les mises à niveau automatiques de produit, les programmes d’installation sont téléchargés sur le dossier `Downloads/TableauAutoUpdate`. Si le dossier `Downloads` n’existe pas, les programmes d’installation sont téléchargés dans le dossier `TEMP/TableauAutoUpdate`.

## Ce que vous devez savoir sur les mises à niveau majeures

Pour plus d’informations sur les nouvelles fonctionnalités ajoutées dans les mises à jour récentes, consultez le [Navigateur de version](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/shared/GYP3SDD2Z). Pour des renseignements sur les solutions des problèmes de sécurité, correctifs de bogues et autres détails d’une version pour tous les produits Tableau, consultez la page [Problèmes connus](https://issues.salesforce.com/).

### Modifications apportées à des classeurs et des sources de données existants (Tableau Desktop uniquement)

Lorsque vous effectuez une mise à niveau à une nouvelle version de Tableau Desktop, les favoris, les classeurs et les sources de données avec lesquels vous étiez en train de travailler (à savoir ceux qui se trouvent dans le référentiel Tableau local sur votre ordinateur) sont toujours disponibles dans la nouvelle version. Pour plus d’informations sur le référentiel Tableau, consultez [Fichiers et dossiers](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#environ_filesandfolders.htm) dans l’aide de Tableau Desktop. Tous les classeurs récents, votre liste de connexions récentes et toutes les personnalisations que votre entreprise a apportées au volet Découverte sont automatiquement importés lorsque vous lancez votre nouvelle version de Tableau Desktop.

Après avoir ouvert et enregistré un classeur ou une source de données avec la version mise à niveau de Tableau Desktop, vous ne pouvez plus l’ouvrir avec des versions plus anciennes. Au lieu de cela, vous devez rétrograder le classeur pour pouvoir l’ouvrir.

**Remarque :** Si vous avez contribué à la version bêta de Tableau Software, vous disposez également d’une version bêta du référentiel Tableau. Le référentiel bêta continue d’exister après l’installation de la nouvelle version majeure, mais Tableau Desktop ne l’utilisera plus. Afin de rendre vos classeurs en version bêta accessibles dans la nouvelle version majeure, copiez les classeurs à partir du référentiel bêta vers votre nouveau référentiel.

### Modifications apportées aux exemples de classeurs de sources de données et d’accélérateurs

Avec une mise à niveau majeure, les nouveaux exemples de classeurs de sources de données et d’accélérateurs remplacent les anciens exemples, à moins que vous ne les ayez modifiés et enregistrés sur un emplacement alternatif. (Avant la version 2022.2, ces accélérateurs étaient appelés des exemples de classeurs.) Les sources de données et les classeurs modifiés sont conservés et les nouveaux exemples de sources de données ou d’accélérateurs équivalents ne sont pas installés. Le processus s’effectue au cas par cas. Par exemple, si vous avez modifié la source de données Exemple - Hypermarché, mais aucun des autres exemples de sources de données ou d’accélérateurs, le programme d’installation remplace tous les autres exemples de sources de données et d’accélérateurs, mais pas la source de données Exemple d’hypermarché.

### Installer une mise à niveau de version sur le même ordinateur

En règle générale, vous mettez à niveau au nouveau numéro de version majeure sur l’ordinateur sur lequel vous exécutiez la précédente version majeure. Vous n’avez pas besoin de désinstaller l’ancienne version avant d’installer la nouvelle.

Vous pouvez installer plusieurs versions de mise à niveau de Tableau Desktop et Tableau Prep Builder sur le même ordinateur. La mise à niveau d’une version de maintenance avec une version plus récente écrasera l’ancienne version.

Pour déterminer si la version de mise à niveau écrasera votre version actuelle, vous pouvez consulter la numérotation des versions du produit. Les exemples suivants montrent si une mise à niveau remplacera la version du produit actuellement installée.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td>Version actuelle</td><td>Version de mise à niveau</td><td>Remplacer?</td></tr><tr><td>2021.3.1</td><td>2021.4.1</td><td>Non</td></tr><tr><td>2021.4.1</td><td>2021.4.2</td><td>Oui</td></tr></tbody></table>

Une fois que vous aurez utilisé la version plus récente pendant un certain temps et que vous aurez mis à niveau tous vos classeurs et workflows, il est recommandé de désinstaller l’ancienne version afin d’éviter toute confusion et de réduire l’encombrement.

### Installer une mise à niveau de version majeure sur un autre ordinateur

Si vous installez une mise à niveau de version majeure de Tableau Desktop ou Tableau Prep Builder sur un autre ordinateur que celui où est installée une version plus ancienne, vous devez d’abord désactiver la clé produit de Tableau Desktop ou Tableau Prep Builder sur l’ordinateur d’origine. Vous pouvez ensuite utiliser cette clé produit pour activer Tableau Desktop sur le nouvel ordinateur. Vous ne pourrez pas utiliser la nouvelle version avant d’avoir transféré la licence. Si vous avez besoin d’effectuer cette opération, consultez [Déplacer ou désactiver des clés produit](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_move_or_deactivate.htm).

Si vous installez une mise à niveau de version de Tableau Desktop ou Tableau Prep Builder dans un environnement avec Tableau Cloud ou Tableau Server où Gestion des licences basée sur la connexion est utilisé, il vous suffit de vous connecter pour activer votre nouvelle installation de Tableau Desktop ou Tableau Prep Builder. Vous n’avez pas besoin de désactiver la version précédente. L’ancienne version, si elle n’est pas utilisée, est automatiquement récupérée par Gestion des licences basée sur la connexion. Pour plus d’informations, consultez [Gestion des licences basée sur la connexion](https://help.tableau.com/current/server/fr-ca/license_lblm.htm).

> [!IMPORTANT]
> 
>  : Tableau Prep Builder est conçu pour fonctionner avec Tableau Desktop. Nous vous recommandons d’installer Tableau Prep Builder sur le même ordinateur que Tableau Desktop.

### Mise à jour des thèmes de classeur (Tableau Desktop uniquement)

Si vous effectuez une mise à niveau depuis une version plus ancienne de Tableau et que vous ouvrez un classeur utilisant le thème Par défaut, votre classeur choisit automatiquement des mises à jour pour ce thème. S’il est défini sur un thème autre que Par défaut, votre classeur conservera ce paramètre. Inversement, vous pouvez modifier le thème de votre classeur de Par défaut en un thème antérieur différent. Consultez [Mise en forme au niveau du classeur](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#formatting_workbook.htm) dans l’aide de Tableau pour plus d’informations.

### Mise à jour du géocodage personnalisé (Tableau Desktop uniquement)

Après une mise à niveau, il est conseillé d’actualiser votre géocodage personnalisé pour bénéficier des éventuels correctifs apportés aux données de géocodage dans Tableau. Consultez [Fusion des données vs. Géocodage personnalisé](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#maps_customgeocode_datablend.htm) dans l’aide de Tableau.

## Ce que vous devez savoir sur les mises à niveau de maintenance (Tableau Desktop uniquement)

Les versions de maintenance font en sorte que votre copie de Tableau Desktop reste à jour des fonctionnalités, des résolutions de sécurité et des correctifs les plus récents. Par défaut, Tableau Desktop est configuré pour installer automatiquement pour vous des versions mineures à l’aide d’une fonctionnalité appelée Mises à jour automatiques de produits. Lorsque vous démarrez Tableau Desktop pour la première fois après la mise à disposition d’une version de maintenance, vous voyez une invite proposant de la télécharger après la fermeture de Tableau Desktop. Vous pouvez également choisir de reporter ou d’ignorer la mise à jour. (La fonctionnalité de mise à jour de produits n’installera pas automatiquement une mise à niveau majeure.)

Vous pouvez également rechercher les mises à jour de produits à tout moment en sélectionnant Rechercher les mises à jour de produits dans le menu Aide. Si une nouvelle version de maintenance est disponible, Tableau vous donne la possibilité de télécharger et d’installer la version la plus récente.

**Remarque :** les options Mises à jour automatiques du produit et Recherche de mises à jour du produit ne sont pas disponibles si votre administrateur a désactivé cette fonctionnalité.

### Modifications apportées à des classeurs et des sources de données existants (Tableau Desktop uniquement)

Avec une version de maintenance, aucune modification n’est apportée aux classeurs, aux sources de données et aux autres fichiers qui se trouvent dans votre référentiel Tableau, et tout ce qui se trouve dans Tableau Desktop devrait avoir le même aspect qu’auparavant. Il existe une exception : lorsque Tableau met occasionnellement à disposition de nouveaux connecteurs de source de données avec une version de maintenance.

Et pour des informations sur les solutions individuelles des problèmes de sécurité, correctifs de bogues et autres modifications d’une version de maintenance, consultez la page [Notes de version](http://www.tableau.com/fr-ca/support/releases). Une autre ressource est à votre disposition : la [stratégie d’abonnement et de maintenance](http://mkt.tableau.com/files/Tableau-Maintenance-Policy.pdf), qui fournit des renseignements de base sur la maintenance produit.

### Si les versions de maintenance ne sont pas installées automatiquement (Tableau Desktop uniquement)

Si les mises à jour de maintenance ne sont pas installées sur votre ordinateur, il se peut que votre copie de Tableau ne soit pas configurée pour les mises à jour automatiques, ou qu’il y ait un problème de mise à jour. Pour plus d’informations, consultez la section [Résoudre les problèmes des mises à jour de maintenance (Tableau Desktop uniquement)](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_troubleshoot.htm#Maintenance_updates) dans l’article consacré à la résolution des problèmes dans ce guide.

Vous pouvez activer ou désactiver les mises à jour de produits dans Tableau Desktop :

- Choisissez Aide > Paramètres et performances > Activer les mises à jour automatiques de produits.

Cette option est uniquement disponible si la fonctionnalité de mise à jour de produits a été activée pendant l’installation du produit. Si elle a été désactivée lors de l’installation, cet élément de menu est également désactivé.