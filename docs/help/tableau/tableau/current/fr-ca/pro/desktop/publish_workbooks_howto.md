---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9def20de31bf03781b1311f74b5683c56feab3fdae206777497d48354abd6c0f
title: Publier un classeur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/publish_workbooks_howto.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 434cbe052d91e07ea37460882d6dc2ce47b0b9c5f031471f54703484ba9bec28
description: Comprehensive steps and options for publishing a workbook to Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Procédure complète de publication d’un classeur

1. Dans Tableau Desktop, ouvrez le classeur que vous souhaitez publier.
2. Sélectionnez **Serveur** > **Publier un classeur**.
    
    Si l’option Publier un classeur n’apparaît pas dans le menu Serveur, vérifiez qu’une feuille de calcul ou un onglet du tableau de bord est actif (pas l’onglet Source de données).
    
    Si nécessaire, connectez-vous à un serveur. Pour Tableau Cloud, entrez **https://online.tableau.com**. Pour plus d’informations, consultez [Se connecter à Tableau Server ou Tableau Cloud depuis Tableau Desktop](https://help.tableau.com/current/pro/desktop/fr-ca/sign_in_server.htm).
3. Dans la boîte de dialogue Publier un classeur, sélectionnez le projet, entrez le nom du classeur et ajoutez des balises de recherche.
    
    Les balises permettent aux utilisateurs de trouver des classeurs associés lors d’une recherche sur le serveur. Séparez les balises par une virgule ou un espace. Pour ajouter une balise contenant un espace, mettez-la entre guillemets.
    
    ![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/publish-add-tags.png)
4. Pour les autorisations, acceptez les paramètres de projet par défaut.
    
    Généralement, un administrateur de site gère les autorisations sur le serveur. Si vous pensez que votre classeur constitue une exception, discutez-en avec votre administrateur pour déterminer la meilleure marche à suivre. Voir [Définir les autorisations tandis que vous publiez une source de données ou un classeur](https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_permissions_add.htm#permissions).
5. Pour les Sources de données : sélectionnez Modifier pour spécifier si les données doivent être intégrées dans le classeur ou publiées séparément, ou comment les utilisateurs doivent s’authentifier auprès des sources de données.
    
    - Si vous publiez un extrait et que vous souhaitez configurer un calendrier d’actualisation, vous devez sélectionner Intégrer un mot de passe ou Autoriser l’accès à l’actualisation.
    - Si votre classeur se connecte à une source de données Tableau, nous vous recommandons d’intégrer le mot de passe. Si vous choisissez plutôt d’inviter des utilisateurs, ceux-ci auront besoin d’autorisations supplémentaires sur la source de données.
    
    Pour plus d’informations, consultez [Définir les informations d’identification pour accéder à vos données publiées](https://help.tableau.com/current/pro/desktop/fr-ca/publishing_sharing_authentication.htm).
6. Configurez les [Options de publication variables](#variable-options) disponibles pour ce classeur.
7. Cliquez sur Publier.
8. (Facultatif) Définissez une programmation d’actualisation pour chaque extrait publié.
    
    Le flux de travail de publication vous guide à travers ces étapes. S’agissant de certains types de données que vous publiez dans Tableau Cloud, le processus de publication lance Tableau Bridge sur votre ordinateur.
    
    Pour plus d’informations, consultez [Programmer des actualisations d’extrait tandis que vous publiez un classeur](https://help.tableau.com/current/pro/desktop/fr-ca/publish_workbooks_schedules.htm).

## Options de publication variables

Les options suivantes s’affichent si elles sont adaptées au classeur en question.

### Afficher ou masquer les feuilles

Par défaut, Tableau Desktop publie toutes les feuilles d’un classeur à plusieurs feuilles. Dans la section Feuilles de la boîte de dialogue Publier un classeur, vous pouvez indiquer les feuilles à inclure. Le masquage des feuilles de calcul est utile lorsque vous souhaitez publier un tableau de bord ou une histoire sans publier les feuilles de calcul utilisées pour les créer.

**Important :** Masquer les feuilles ne constitue pas une mesure de sécurité. Toute personne disposant de l’autorisation de Télécharger Classeur/ Enregistrer une copie peut accéder aux feuilles masquées. D’autres autorisations de modification peuvent également permettre l’accès à des feuilles masquées. Pour plus d’informations, consultez [Accès et propriété du contenu](https://help.tableau.com/current/server/fr-ca/permissions.htm) dans l’aide de Tableau Server.

### Afficher les feuilles sous forme d’onglets

Si vous sélectionnez plusieurs feuilles à afficher, vous pouvez indiquer la façon dont les utilisateurs les parcourent.

- Cochez la case Afficher les feuilles sous forme d’onglets pour offrir une navigation basée sur des onglets.
    
    ![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pubilsh_sheets_as_tabs.png)
- Décochez la case pour permettre aux utilisateurs d’ouvrir une seule vue à la fois.

Notez que la configuration des onglets des feuilles a également un impact sur les autorisations. Lorsqu’un classeur affiche les feuilles sous forme d’onglets, des règles d’autorisation au niveau du classeur sont appliquées aux feuilles. Lorsque les feuilles ne sont pas affichées sous forme d’onglets, les modifications apportées aux autorisations du classeur ne s’appliquent pas aux feuilles individuelles (ou vues). Les autorisations au niveau de la vue doivent être définies indépendamment. Pour plus d’informations, consultez l’onglet [Définir les autorisations de contenu](https://help.tableau.com/current/server/fr-ca/permissions.htm#set-permissions) dans la rubrique [Autorisations](https://help.tableau.com/current/server/fr-ca/permissions.htm) .

### Afficher les sélections

L’option Afficher les sélections permet de mettre en évidence une partie précise de la vue lorsque d’autres utilisateurs ouvrent le classeur. Effectuez vos sélections dans Tableau Desktop avant de lancer le processus de publication.

### Inclure des fichiers externes

En général, si vos vues contiennent des informations qui ne sont pas disponibles sur le serveur, vous pouvez utiliser l’option Inclure des fichiers externes lors de la publication. Grâce à cette option, vous pouvez inclure un fichier plat local. Lorsque vous cochez la case Inclure des fichiers externes, Tableau compresse une copie du fichier local (par exemple Excel ou CSV) dans le classeur. Cette option permet à d’autres personnes de voir les données, mais sous la forme d’un instantané statique.

La disponibilité de l’option Inclure des fichiers externes dépend du fait que vous publiez sur Tableau Server ou sur Tableau Cloud.

**Pour Tableau Server**

Si vous publiez du contenu qui fait référence à des données ou à des images situées sur un lecteur mappé, vous pouvez sélectionner l’option Inclure des fichiers externes lorsque vous publiez. Vous pouvez également modifier les informations de connexion de manière à ce que le classeur fasse référence au chemin d’accès UNC aux données. Par exemple, vous pouvez modifier **D :\\datasource.xls** en **\\\\filesrv\\datasource.xls**.

**Pour Tableau Cloud**

Vous pouvez publier un classeur connecté à des données locales, tels que des données de réseau privé sous Excel ou au format texte, ou des fichiers Excel et des données SQL Server, auxquelles Tableau Cloud ne peut pas se connecter directement. Vérifiez si les connexions de la source de données sont prises en charge par Tableau Bridge. Pour plus d’informations, consultez [connecteurs pris en charge](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm#supported-connectors).

Effectuez l’une des actions suivantes :

- Si tous les connecteurs sont pris en charge par Tableau Bridge, vous pouvez ignorer la case à cocher **Inclure les fichiers externes**, mais vous devez utiliser Bridge pour conserver les données à jour. Pour plus d’informations,, consultez [Utiliser Tableau Bridge pour conserver les données Tableau Cloud à jour](https://help.tableau.com/current/online/fr-ca/qs_refresh_local_data.htm).
- Si l’une des connexions de la source de données n’est pas prise en charge par Tableau Bridge, vous pouvez cocher la case **Inclure des **fichiers** externes**. Tableau Cloud peut ensuite actualiser les données auxquelles il est possible de se connecter directement. Les données basées sur des fichiers ne peuvent pas être actualisées et les données qu’ils contiennent resteront statiques dans ce cas
- En ce qui concerne les fichiers plats (Excel, .csv, .txt), vous n’avez pas besoin de cocher la case Inclure des fichiers externes. Un extrait d’ombre est créé et la vue devrait s’afficher correctement.   
    De plus, si vous publiez indépendamment une source de données (non intégrée dans un classeur), le fait de cocher la case Inclure des fichiers externes ne stockera pas le fichier sur le serveur. Pour garder à jour une source de données publiée, vous devez utiliser Tableau Bridge et vous assurer que le fichier est hébergé dans un emplacement réseau accessible (chemin UNC).

### Prévisualiser la disposition pour les appareils

Pour voir comment vos créations s’affichent sur des appareils mobiles, cliquez sur Prévisualiser la disposition sur les appareils dans le navigateur une fois la publication terminée. Choisissez ensuite un type d’appareil au-dessus de la visualisation, ainsi qu’un tableau de bord spécifique dans le menu de droite.

Si l’aperçu pour un appareil ne vous convient pas, ouvrez le classeur dans Tableau Desktop, [ajustez les dispositions pour les appareils](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_dsd_create.htm) et republiez.

![Aperçu des dispositions sur les appareils avec des onglets pour ordinateur de bureau, tablette et téléphone.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dashboard_dsd_web_preview.png)

### Choisir comment générer des images miniatures pour des classeurs avec des filtres utilisateur

Sur le serveur, les utilisateurs peuvent parcourir le contenu Tableau avec une vue en image miniature. Ces images miniatures sont basées sur les feuilles de classeur. Si votre classeur contient des filtres utilisateur, vous pouvez indiquer le filtre à utiliser pour créer les images miniatures. Par exemple, si vous souhaitez que la miniature affiche toutes les régions d’une prévision de ventes, générez les images miniatures en fonction d’un utilisateur autorisé à voir toutes les régions.

Dans les scénarios suivants, une image générique s’affiche en lieu et place de la miniature.

- L’utilisateur que vous sélectionnez n’est pas autorisé à visualiser les données.
- Les données proviennent d’une source de données Tableau Server qui utilise des filtres de source de données, des calculs utilisateur, l’emprunt d’identité ou autres références utilisateur.

![Un curseur survole le bouton Vue spécifique à l’utilisateur pour révéler une miniature avec plus de détails.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/thumbnails2.png)

Pour en savoir plus sur les filtres utilisateur, consultez [Restreindre l’accès au niveau des lignes de données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_userfilters.htm).