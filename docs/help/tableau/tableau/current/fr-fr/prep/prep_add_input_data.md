---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df6e79ee7f1c64c1cc1cb19069fa3d40fd4f50bad1d6ec8f75df6aa1db49bf11
title: Ajouter des données supplémentaires à l’étape des données entrantes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/prep/prep_add_input_data.md
canonical_url: https://help.tableau.com/current/prep/fr-fr/prep_add_input_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a548530193d02cbd2e8d596513735519bef0caac544c312f16f41baff35d5a07
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
---
[Passer au contenu principal](#main-content)

# Ajouter des données supplémentaires à l’étape des données entrantes

**Remarque** : depuis la version 2020.4.1, vous pouvez désormais créer et modifier des flux dans Tableau Server et Tableau Cloud. Le contenu de cette rubrique s’applique à toutes les plates-formes, sauf mention spécifique. Pour plus d’informations sur la création de flux sur le Web, consultez **Tableau Prep sur le Web** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/prep_web_auth.htm) et [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/prep_web_auth.htm).

Après vous être connecté à vos sources de données et avoir démarré la création de votre flux, vous voudrez peut-être actualiser vos connexions de données à mesure que de nouvelles données sont introduites. Vous pouvez également lier ou réunir des ensembles de données à l’étape des données entrantes pour optimiser le travail avec des sources de données plus volumineuses.

## Actualiser les données de l’étape d’entrée ou modifier votre connexion

Si des données changent dans vos fichiers ou tables d’entrée après que vous avez commencé à travailler avec votre flux, vous pouvez actualiser l’étape des données entrantes de manière à intégrer les nouvelles données. Vous pouvez également modifier et mettre à jour facilement les différentes connexions des étapes des données entrantes sans interrompre votre flux.

### Actualiser votre source de données

Dans une session Tableau Prep, vous disposez de plusieurs options pour actualiser les données de votre flux. La plupart des types de données puissent être actualisés à l’aide des options décrites dans cette section, mais il existe certaines limitations.

- **Entrée de fichier** : vous pouvez actualiser ces types de données dans Tableau Prep Builder et Tableau Server. Vous ne pouvez pas modifier ce type de données dans Tableau Cloud. Au lieu de cela, vous pouvez actualiser les données de fichier dans Tableau Prep Builder, puis republier le flux sur Tableau Cloud.
- **Entrées Google Drive, One Drive, Dropbox, Box :** pour actualiser ces types de sources de données, modifiez la connexion et remplacez-la.

#### Actualiser la source de données dans le volet Flux

Dans le volet Flux, faites un clic droit sur l’étape des données entrantes que vous souhaitez actualiser et sélectionnez Actualiser dans le menu.

![Un menu déroulant avec sélection de l’option Actualiser.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_refresh_data.png)

#### Actualiser la source de données à partir du menu supérieur

Depuis la version 2026.1, vous pouvez voir la dernière fois qu’une source de données a été actualisée dans une session de flux. Si la source de données n’a pas été actualisée dans la session de flux, le statut de l’actualisation indique Jamais. Lorsque vous ouvrez le flux pour la première fois, toutes les sources de données de la liste affichent le statut Jamais. Ce statut n’est pas non plus mis à jour en cas d’exécution programmée des flux.

![Dans Tableau Prep, liste des sources de données qui se trouvent dans le flux et date de leur dernière actualisation.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_refresh_data_list.png)

Sélectionnez une source de données individuelle dans la liste pour l’actualiser, ou actualisez toutes les sources de données du flux en cliquant sur le bouton d’actualisation. Les sources de données qui ne peuvent pas être actualisées à l’aide de cette méthode figureront dans la liste, mais s’afficheront en grisé.

Pour actualiser une source de données depuis le menu Actualiser, effectuez l’une des opérations suivantes :

- Dans le volet Flux sur le menu supérieur, cliquez sur le bouton Actualiser pour actualiser les données à toutes les étapes des données entrantes. Seules les sources de données pouvant être actualisées à l’aide de cette méthode seront actualisées.
    
    ![L’icône Actualiser.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_refresh_top_menu.png)
- Si vous souhaitez actualiser la source de données pour une seule étape de données entrantes, cliquez sur la flèche déroulante à côté du bouton d’actualisation et sélectionnez la source de données dans la liste.

### Remplacer votre source de données

_S’applique aux types de fichiers, aux sources de données et aux extraits dans Tableau Prep Builder et sur le Web._

Actualisez votre source de données en modifiant les connexions d’entrée individuelles ou en remplaçant les sources de données de flux individuelles par une source de données différente.

#### Modifier la connexion

Utilisez cette option pour actualiser vos informations d’identification ou remplacer la source de données par le même type de source de données.

**Remarque** : pour maintenir les performances, Tableau Prep échantillonne de grands ensembles de données. Si vos données sont échantillonnées, vous pouvez ou non voir vos nouvelles données dans le volet Profil. Vous pouvez modifier les paramètres d’échantillonnage de vos données dans l’onglet Échantillon de données de l’étape des données entrantes, mais cela peut avoir une incidence sur les performances. Pour plus d’informations sur le paramétrage de la taille de votre échantillon de données, voir [Définir la taille de votre échantillon de données](https://help.tableau.com/current/prep/fr-fr/prep_configure_dastaset.htm#sample).

1. Dans le volet Connexions, cliquez avec le bouton droit de la souris ou Ctrl-clic (MacOS) sur la source de données et sélectionnez Modifier.
    
    ![Le menu contextuel sur une connexion dans le volet Données avec l’option Modifier en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_edit_connection.png)
2. Rétablissez votre connexion en vous connectant à la base de données ou en re-sélectionnant le fichier ou l’extrait Tableau.

#### Remplacer la connexion d’entrée

Remplacez facilement une source de données existante dans votre flux par n’importe quelle nouvelle source de données sans interrompre la connexion du flux. En fonction de votre version de Tableau Prep, vous pouvez faire glisser et déposer une nouvelle source de données sur votre ancienne source de données ou déconnecter et reconnecter manuellement votre source de données.

**Remplacer la connexion d’entrée par glisser-déposer** (à partir de la version 20224)

1. Dans le volet Connexions , faites glisser la nouvelle table vers le volet Flux au-dessus de l’étape d’entrée que vous souhaitez remplacer et déposez-la sur l’option Remplacer.
    
    ![Remplacer un champ dans Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_input_replace.png)
2. Reconfigurez tous les paramètres et corrigez les erreurs si nécessaire.
    
    ![Faire glisser et déposer de nouvelles tables dans le volet Flux pour remplacer la connexion d’entrée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_replace_input_settings.png)

Déconnecter et reconnecter manuellement une source de données d’entrée (version 2022.3 et antérieure)

1. Dans le volet Flux, faites un clic droit sur l’étape des données entrantes que vous souhaitez actualiser, puis sélectionnez Supprimer dans le menu.
    
    ![Le menu contextuel sur une étape des données entrantes de flux Tableau Prep avec l’option Supprimer en surbrillance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_refresh1.png)
    
    Votre flux sera alors provisoirement dans un état d’erreur.
    
    ![Un flux sans étape des données entrantes affichant un état d’erreur.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_refresh2.png)
2. Connectez-vous à la source de données nouvelle ou mise à jour.
3. Faites glisser la table vers le volet Flux en haut de la seconde étape du flux où vous souhaitez ajouter l’étape des données entrantes. Déposez-la sur l’option Ajouter pour la reconnecter au flux.
    
    ![Faire glisser une connexion sur l’espace de Tableau Prep et la déposer pour ajouter manuellement une étape des données entrantes au flux.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_refresh_remove.png)

## Réunir des fichiers et des tables de base de données dans l’étape des données entrantes

_Les unions d’entrée ne peuvent être modifiées et créées que dans Tableau Prep Builder, mais peuvent être programmées pour s’exécuter sur le Web._

Lorsque vous travaillez avec plusieurs fichiers ou tables de base de données depuis une source de données unique, vous pouvez appliquer des filtres pour rechercher des fichiers ou utiliser la recherche avec caractères génériques pour rechercher des tables, puis réunir les données de manière à inclure toutes ces données de fichiers et de tables dans l’étape des données entrantes. Pour pouvoir être réunis, les fichiers doivent être dans le même répertoire ou sous-répertoire.

**Remarque** : cette option n’est pas disponible pour les extraits Tableau.

Les nouveaux fichiers qui sont ajoutés au même dossier correspondant aux critères de filtre sont automatiquement inclus dans l’union la prochaine fois que vous ouvrez le flux ou que vous l’exécutez depuis la ligne de commande.

Les fichiers de flux complets (.tflx) ne récupèrent pas automatiquement les nouveaux fichiers étant donné que ceux-ci sont déjà compressés avec le flux. Pour inclure les nouveaux fichiers pour les flux compressés, ouvrez le fichier de flux (.tfl) dans Tableau Prep Builder afin de récupérer les nouveaux fichiers puis recompressez le flux de manière à inclure les nouvelles données de fichiers.

Pour réunir des tables de bases de données, les tables doivent se trouver dans la même base de données et la connexion à la base de données doit prendre en charge la recherche avec caractères génériques. Les bases de données suivantes prennent en charge ce type d’union :

- Amazon Redshift
- Microsoft SQL Server
- MySQL
- Oracle
- PostgreSQL

Si vous ajoutez ou supprimez des fichiers ou des tables après avoir créé l’union, vous pouvez actualiser l’étape des données entrantes de manière à mettre à jour votre flux avec les données nouvelles ou modifiées.

Si vous avez besoin de réunir des données à partir de sources de données différentes, vous pouvez le faire à l’aide de l’étape Union. Pour plus d’informations sur la création des étapes Union, consultez [Réunir vos données](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm#Union).

### Réunir des fichiers

Par défaut, Tableau Prep Builder réunit tous les fichiers .csv dans le même répertoire que le fichier .csv auquel vous êtes connecté ou toutes les feuilles du fichier Excel auquel vous êtes connecté.

Si vous souhaitez modifier l’union par défaut, vous pouvez spécifier des critères de filtre supplémentaires pour trouver les fichiers ou les feuilles à inclure dans l’union.

#### Critères de filtrage de base

Dans Tableau Prep Builder version 2022.1.1 et versions antérieures, vous pouvez choisir parmi les critères suivants :

- Rechercher dans : sélectionnez le répertoire à utiliser pour rechercher des fichiers. Sélectionnez la case à cocher Inclure les sous-dossiers pour inclure les fichiers dans le sous-répertoire du dossier parent.
- Fichiers : choisissez d’inclure ou d’exclure les fichiers correspondant aux critères de la recherche avec caractères génériques.
- Modèle de correspondance (xxx\*) : entrez un modèle de recherche avec caractères génériques pour trouver les fichiers contenant ces caractères dans le nom de fichier. Par exemple, si vous avez entré commande\*, tous les fichiers incluant « commande » dans le nom de fichier sont retournés. Laissez ce champ vide pour inclure tous les fichiers du répertoire spécifié.

#### Filtres supplémentaires

_Pris en charge dans Tableau Prep Builder version 2022.2.1 et versions ultérieures et pour les flux publiés sur Tableau Cloud._

**Remarque** : si vous utilisez des filtres supplémentaires dans votre flux, la planification des flux n’est actuellement disponible qu’à l’aide de Tableau Cloud . Vous pouvez exécuter le flux manuellement dans Tableau Prep Builder ou via l’interface de ligne de commande. Cette fonctionnalité n’est pas compatible avec Tableau Server version 2022.1 et versions antérieures.

À partir de Tableau Prep Builder version 2022.2.1 et versions ultérieures, les options de filtrage lors de la recherche de fichiers à réunir ont changé. Vous continuez à spécifier un répertoire et un sous-répertoire dans lesquels effectuer la recherche, mais vous pouvez désormais définir plusieurs filtres pour effectuer une recherche plus granulaire.

Ces options de filtrage s’appliquent aux types de fichiers Texte, Microsoft Excel et Statistiques. Vous pouvez sélectionner plusieurs filtres. Chaque filtre est appliqué séparément, dans l’ordre dans lequel vous les sélectionnez, de haut en bas. Les filtres ne peuvent actuellement pas être déplacés une fois qu’ils ont été ajoutés, mais vous pouvez supprimer et ajouter des filtres selon les besoins.

![Filtres supplémentaires dans Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wildcard_union_filters.png)

Choisissez l’un des filtres suivants :

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Filtre</th><th>Description</th></tr><tr><td>Nom de fichier</td><td>Sélectionnez <span class="uicontrol">Correspond</span> ou <span class="uicontrol">Ne correspond pas</span> pour un modèle de nom de fichier. Par exemple&nbsp;: «&nbsp;commandes*&nbsp;».</td></tr><tr><td>Taille du fichier</td><td><p>Filtrez les fichiers en sélectionnant une <span class="uicontrol">Plage de tailles</span> ou un <span class="uicontrol">Classé par taille</span>.</p><p><span class="uicontrol">Plage de tailles</span>&nbsp;: choisissez l’une des options suivantes&nbsp;:</p><ul><li>Spécifiez une plage de valeurs.</li><li>Sélectionnez un opérateur <span class="uicontrol">Inférieur à</span>, <span class="uicontrol">Inférieur ou égal à</span>, <span class="uicontrol">Supérieur ou égal à</span> ou <span class="uicontrol">Supérieur à</span> et appliquez-le à une seule valeur.</li></ul><p><span class="uicontrol">Classé par taille</span> : incluez ou excluez les N fichiers les plus grands ou les plus petits.</p></td></tr><tr><td>Date de création</td><td><p>Filtrez les fichiers en sélectionnant <span class="uicontrol">Plage de dates</span>, <span class="uicontrol">Date relative</span> ou <span class="uicontrol">Classé par date</span>.</p><p><span class="uicontrol">Plage de dates</span>&nbsp;: choisissez l’une des options suivantes&nbsp;:</p><ul><li>Spécifiez une date et une plage horaire.</li><li>Sélectionnez un opérateur <span class="uicontrol">Avant</span>, <span class="uicontrol">Avant ou égal à</span>, <span class="uicontrol">Après ou égal à</span> ou <span class="uicontrol">Après</span> et appliquez-le à une seule valeur.</li></ul><p><span class="uicontrol">Date relative</span>&nbsp;: incluez ou excluez une plage exacte d’années, de trimestres, de mois, de semaines ou de jours. Vous pouvez également configurer un ancrage relatif à une date spécifique.</p><p class="note"><b>Remarque&nbsp;: </b>les périodes de dates «&nbsp;Dernier&nbsp;» incluent l’unité de temps actuelle complète, même si certaines dates n’ont pas encore eu lieu. Par exemple, si vous sélectionnez le mois dernier et que la date actuelle est le 7 janvier, Tableau affiche les dates allant du 1er janvier au 31 janvier.</p><p><span class="uicontrol">Classé par date</span> : incluez ou excluez les N fichiers les plus récents ou les plus anciens.</p></td></tr><tr><td>Date de modification</td><td><p>Filtrez les fichiers en sélectionnant <span class="uicontrol">Plage de dates</span>, <span class="uicontrol">Date relative</span> ou <span class="uicontrol">Classé par date</span>.</p><p><span class="uicontrol">Plage de dates</span>&nbsp;: choisissez l’une des options suivantes&nbsp;:</p><ul><li>Spécifiez une date et une plage horaire.</li><li>Sélectionnez un opérateur <span class="uicontrol">Avant</span>, <span class="uicontrol">Avant ou égal à</span>, <span class="uicontrol">Après ou égal à</span> ou <span class="uicontrol">Après</span> et appliquez-le à une seule valeur.</li></ul><p><span class="uicontrol">Date relative</span>&nbsp;: incluez ou excluez une plage exacte d’années, de trimestres, de mois, de semaines ou de jours. Vous pouvez également configurer un ancrage relatif à une date spécifique.</p><p class="note"><b>Remarque&nbsp;: </b>les périodes de dates «&nbsp;Dernier&nbsp;» incluent l’unité de temps actuelle complète, même si certaines dates n’ont pas encore eu lieu. Par exemple, si vous sélectionnez le mois dernier et que la date actuelle est le 7 janvier, Tableau affiche les dates allant du 1er janvier au 31 janvier.</p><p><span class="uicontrol">Classé par date</span> : incluez ou excluez les N fichiers les plus récents ou les plus anciens.</p></td></tr></tbody></table>

**Remarque** : les instructions ci-dessous varient en fonction de votre version de Tableau Prep Builder.

#### Créer une union d’entrée

_S’applique à Tableau Prep Builder version 2022.2.1 et versions ultérieures_

1. Cliquez sur le bouton Ajouter une connexion ![Un bouton pour ajouter une connexion de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addconnection.png) et sous Connexion, cliquez sur Fichier texte pour les fichiers .csv, sur Microsoft Excel pour les fichiers Excel ou sur Fichier de statistiques pour les fichiers de statistiques, puis sélectionnez un fichier à ouvrir.
2. Dans le volet Entrée, sélectionnez l’onglet Tables, puis sélectionnez Réunir plusieurs tables.
    
    ![Table d’entrée avec la source choisie comme option Réunir des tables multiples.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_inputunion1.png)
3. Sélectionnez un dossier dans lequel effectuer la recherche. Vous pouvez également inclure tous les sous-dossiers répertoriés dans un répertoire donné pour élargir votre recherche.
4. Cliquez sur Ajouter un filtre de fichiers et sélectionnez l’une des options suivantes :
    
    - Nom du fichier : saisissez un modèle de nom à rechercher.
    - Taille du fichier : recherche par plage de tailles ou classement par taille.
    - Date de création : recherche par plage de dates, date relative ou classement par date.
    - Date de modification : recherche par plage de dates, date relative ou classement par date.
5. Cliquez à nouveau sur Ajouter un filtre de fichiers pour ajouter d’autres filtres.
    
    Les résultats du filtre sont affichés dans la section Tables incluses.
    
    ![Table d’entrée avec deux tables incluses.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_inputunion2.png)
6. Cliquez sur Appliquer pour réunir les fichiers.

Lorsque vous ajoutez une nouvelle étape au flux, vous pouvez voir tous les fichiers ajoutés à l’ensemble de données dans le champ Chemins d’accès des fichiers dans le volet Profil. Ce champ est ajouté automatiquement.

![Lorsque vous ajoutez une nouvelle étape au flux, vous pouvez voir tous les fichiers ajoutés à l’ensemble de données dans le champ Chemin d’accès du fichier dans le volet Profil](/tableau/current/fr-fr/prep/fr-fr/Img/prep_inputunion3.png)

Créer une union des données entrantes (version 2022.1.1 et antérieure)

1. Cliquez sur le bouton Ajouter une connexion ![Un bouton pour ajouter une connexion de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addconnection.png) et sous Connexion, cliquez sur Fichier texte pour les fichiers .csv ou sur Microsoft Excel pour les fichiers Excel, puis sélectionnez un fichier à ouvrir.
2. Dans le volet Entrée, sélectionnez l’onglet Plusieurs fichiers puis sélectionnez Union avec caractères génériques.
    
    ![Une union des données entrantes utilisant un modèle de correspondance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wildcard.png)
    
    L’exemple ci-dessous montre une union des données entrantes utilisant un modèle de correspondance. Le signe plus sur l’icône du fichier dans l’étape des données entrantes sur Orders\_Central sur le volet Flux indique que cette étape inclut une union des données entrantes. Les fichiers de l’union sont répertoriés sous Fichiers inclus.
    
    ![Une union des données entrantes utilisant un modèle de correspondance.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wildcard_apply.png)
3. Utilisez les options de recherche, de fichier et de modèle de correspondance pour trouver les fichiers que vous souhaitez réunir.
4. Cliquez sur Appliquer pour réunir les fichiers.

Lorsque vous ajoutez une nouvelle étape au flux, vous pouvez voir tous les fichiers ajoutés à l’ensemble de données dans le champ Chemins d’accès des fichiers dans le volet Profil. Ce champ est ajouté automatiquement.

![Tous les fichiers ajoutés à l’ensemble de données dans le champ Chemin d’accès du fichier du volet Profil.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_wildcard2.png)

### Tables de la base de données d’union

_Pris en charge dans Tableau Prep Builder à partir de la version 2018.3.1_

**Remarque** : l’interface d’union des données entrantes pour les tables de base de données a été mise à jour dans Tableau Prep Builder version 2022.2.1. Vos options peuvent se présenter de différentes manières selon votre version.

1. Cliquez sur le bouton Ajouter une connexion ![Un bouton pour ajouter une connexion de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addconnection.png) et sous Connexion,connectez-vous à une base de données prenant en charge l’union des données entrantes.
2. Faites glisser une table vers le volet Flux.
3. Dans le volet Entrée, sélectionnez l’onglet Tables, puis sélectionnez Réunir plusieurs tables.
    
    _Dans les versions antérieures, sélectionnez l’onglet Tables multiples puis sélectionnez Union avec caractères génériques._
    
    ![L’onglet Tables dans le volet d’entrée d’un flux Tableau Prep.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_databaseunion_2022.2.png)
4. Dans le champ Tables, sélectionnez Inclure ou Exclure dans la liste déroulante, puis saisissez un modèle correspondant pour trouver les tables que vous souhaitez réunir.
    
    _Dans les versions précédentes, utilisez les options de recherche, de tables et de modèle de correspondance._
    
    Seules les tables qui s’affichent dans le volet Connexions dans la section Tables peuvent être incluses dans l’union. La recherche pour l’union des données entrantes ne peut pas effectuer de recherche dans des schémas ou dans la connexion à des bases de données pour trouver des tables.
5. Cliquez sur Appliquer pour réunir les données de table.
    
    Lorsque vous ajoutez une nouvelle étape au flux, vous pouvez voir toutes les tables ajoutées à l’ensemble de données dans le champ Noms des tables du volet Profil. Ce champ est ajouté automatiquement.
    
    ![Un flux Tableau Prep montrant le champ Noms des tables ajouté après l’union de plusieurs tables à l’étape des données entrantes.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_database_tables_2022.2.png)

### Fusionner des champs après une union

Après avoir créé une union dans l’étape des données entrantes, vous souhaiterez peut-être fusionner les champs. Vous pouvez le faire dans toute étape suivante, sauf pour les étapes Entrée ou Sortie. Pour plus d’informations, consultez [Options supplémentaires de fusion des champs](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm#merge_fields).

## Lier des données dans l’étape des données entrantes

Dans Tableau Prep Builder (depuis la version 2019.3.1) et sur le Web, lorsque vous vous connectez à des bases de données contenant des tables avec des données relationnelles, Tableau Prep peut désormais détecter et afficher les champs d’une table qui sont identifiés en tant qu’identificateur unique, les champs identifiés en tant que champ lié, ainsi que les noms de table associés à ces champs.

Une nouvelle colonne appelée Clés liées apparaît dans le volet Entrée et affiche les relations suivantes, le cas échéant :

- ![Une icône en forme de clé de maison. ](/tableau/current/fr-fr/prep/fr-fr/Img/prep_pirmary_key_icon.png) Identificateur unique. Ce champ identifie de manière unique chaque ligne du tableau. Une table peut contenir plusieurs identificateurs uniques. Les valeurs des champs doivent être uniques et ne peuvent pas être vides ou null.
- ![L’icône de clé liée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_related_key_icon.png) Domaine connexe. Ce champ associe la table à une autre table dans la base de données. Une table peut comporter plusieurs champs associées.
- ![Une icône avec deux clés et un lien qui représente un identificateur unique dans une table et lie également la table à une autre table dans la base de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_combo_key_icon.png) À la fois identificateur unique et champ associé. Le champ est un identificateur unique dans cette table et il associe également la table à une autre table dans la base de données.

![Description des clés liées dans un exemple de table.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_linked_keys1.png)

Vous pouvez utiliser ces relations pour trouver et ajouter rapidement les tables associées à votre flux ou créer des jointures à partir de l’étape des données entrantes. Cette fonctionnalité est disponible pour tous les connecteurs de base de données pris en charge dans lesquels des relations entre tables sont définies.

1. Connectez-vous à une base de données (par exemple Microsoft SQL Server) qui contient des données de relation pour des champs, par exemple des identificateurs uniques ou des champs associés (clé étrangère).
2. Dans le volet Entrée, cliquez sur un champ marqué comme champ associé ![L’icône de clé liée.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_related_key_icon.png) ou comme ![Une icône avec deux clés et un lien qui représente un identificateur unique dans une table et lie également la table à une autre table dans la base de données.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_combo_key_icon.png), à la fois un identificateur unique et un champ associé.
    
    Une boîte de dialogue affiche la liste des tables associées.
3. Pointez sur la table que vous souhaitez ajouter ou lier, et cliquez sur le bouton Plus pour ajouter la table à votre flux. Sinon, cliquez sur le bouton Lier pour créer une jointure avec la table sélectionnée.
    
    ![L’élément de menu affichant les tables liées.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_linked_keys2.png)
    
    Si vous créez une jointure, Tableau Prep utilise la relation de champ définie pour lier les tables et vous présente un aperçu des clauses de jointure qu’il utilisera pour créer la jointure.
    
    ![Un exemple de clés liées à partir de deux tables.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_linked_keys3.png)
4. Vous pouvez également lier des tables associées à partir du menu du volet Flux. Cliquez sur l’icône plus ![Un bouton avec un signe Plus.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_addicon.png), puis sélectionnez Ajouter une jointure pour afficher la liste des tables liées. Tableau Prep crée la jointure en fonction des champs qui constituent la relation entre les deux tables.
    
    **Remarque** : si aucune relation entre tables n’est définie pour votre table, cette option n’est pas disponible.
    
    ![Élément de menu montrant comment ajouter une jointure avec des exemples de tables.](/tableau/current/fr-fr/prep/fr-fr/Img/prep_linked_keys4.png)

Pour plus d’informations sur l’utilisation des jointures, consultez [Lier vos données](https://help.tableau.com/current/prep/fr-fr/prep_combine.htm#Join).