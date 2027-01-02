---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8639a4a493d3c2ab6e190dd1bc9e25f37c409ec479e100cd554f9372ea66a80a
title: Créer et organiser votre flux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/prep/prep_build_flow.md
canonical_url: https://help.tableau.com/current/prep/fr-ca/prep_build_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d33dba5e4f86a0e1a0aca564c80882c9b90c8694f34956a8d4e47f2ad5682ce
description: Build and organize a Tableau Prep flow by adding, inserting, and grouping steps.
products:
  - Tableau Prep
---
[Passer au contenu principal](#main-content)

# Créer et organiser votre flux

**Remarque :** Depuis la version 2020.4.1, vous pouvez désormais créer et modifier des flux dans Tableau Server et Tableau Cloud. Le contenu de cette rubrique s’applique à toutes les plateformes, sauf mention spécifique. Pour plus d’informations sur la création de flux sur le Web, consultez **Tableau Prep sur le Web** dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/prep_web_auth.htm) et de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/prep_web_auth.htm).

Après vous être connecté aux données que vous souhaitez inclure dans votre flux, vous pouvez commencer le nettoyage et l’organisation de vos données en ajoutant de nouvelles étapes au flux ou en insérant des étapes entre les étapes existantes.

Pour organiser votre flux, vous pouvez modifier les couleurs par défaut des étapes, ajouter des descriptions afin de fournir le contexte de vos étapes ou de vos actions de nettoyage, ou réorganiser la disposition de votre flux afin de faciliter le suivi des flux complexes.

## Ajouter ou insérer des étapes

Au fur et à mesure que vous construisez votre flux, vous pouvez ajouter différents types d’étapes pour effectuer les actions dont vous avez besoin. Par exemple, ajoutez une Étape de nettoyage pour effectuer des opérations telles que scinder des champs, appliquer des filtres ou effectuer diverses autres opérations de nettoyage de données désordonnées. Utilisez un type d’étape Jointure ou Union pour combiner des tables de données ou ajoutez un type d’étape Script pour intégrer vos scripts R ou Python dans votre flux.

À mesure que votre flux commence à prendre forme, vous devrez peut-être revenir aux étapes précédentes de votre flux et insérer différents types d’étapes pour effectuer diverses actions, par exemple ajouter une étape de nettoyage supplémentaire ou agréger vos données afin d’utiliser le même niveau de détail qu’une étape ultérieure.

**Remarque :** les options de menu que vous verrez varient selon votre version de Tableau Prep Builder et selon que vous choisissez d’ajouter une étape pour créer l’étape suivante du flux ou d’insérer une étape entre les étapes existantes. Si vous utilisez Tableau Prep Builder version 2019.3.1 ou une version antérieure, reportez-vous à cette section pour voir vos options de menu.

Vous ne pouvez pas ajouter des étapes de saisie à l’aide de ces menus. Pour cela, vous devez faire glisser les tables du volet Connexions vers le volet Flux. Pour plus d’informations, consultez [Se connecter aux données](https://help.tableau.com/current/prep/fr-ca/prep_connect.htm).

### Ajouter des étapes

Après vous être connecté à vos données et avoir fait glisser une table dans l’espace de travail, cliquez sur le bouton plus ![Un bouton avec un signe plus pour ajouter des étapes de flux.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_add_icon.png) pour sélectionner un type d’étape dans le menu. Sinon, cliquez sur l’étape de nettoyage suggérée (Tableau Prep Builder version 2020.3.3 et ultérieure) pour ajouter automatiquement une étape de nettoyage à votre flux.

<table style="width: 100%;"><colgroup><col style="width: 267px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_plus_iconmenu.png" alt="Un menu de ligne de flux Tableau Prep est ouvert et les options de Prep sont affichées."></p></td><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_first5.png" alt="L’interface du flux Tableau Prep Builder montrant l’étape de nettoyage suggérée."></td></tr></tbody></table>

Sélectionnez un type d’étape :

- Étape de étape : ajoutez une étape de nettoyage pour effectuer diverses actions de nettoyage. Pour plus d’informations sur les diverses actions de nettoyage disponibles, consultez la section [Nettoyer et organiser les données](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm).
    
    **Remarque :** dans la version Tableau Prep Builder 2019.4.2, l’option Ajouter une branche a été remplacée par l’option Étape de nettoyage. Pour scinder votre flux en différentes branches, cliquez sur le bouton plus ![Un bouton avec un signe plus pour ajouter des étapes de flux.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_add_icon.png) entre deux étapes existantes et sélectionnez un type d’étape dans le menu Ajouter.
- Nouvelles lignes : générez de nouvelles lignes pour combler les lacunes de votre ensemble de données séquentielles. Pour plus d’informations, consultez [Combler les lacunes dans les données séquentielles](https://help.tableau.com/current/prep/fr-ca/prep_new_rows.htm).
    
    Agréger : créez une étape d’agrégation pour sélectionner les champs et modifier leur niveau de détail. Pour plus d’informations, consultez [Agréger et regrouper les données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Group).
- Permuter : créez une étape de permutation pour effectuer diverses options de permutation, par exemple convertir des données de colonnes en lignes, ou des données de lignes en colonnes. Vous pouvez également configurer une permutation de caractère générique pour ajouter automatiquement de nouvelles données à votre permutation. Pour plus d’informations, consultez la section [Permuter vos données](https://help.tableau.com/current/prep/fr-ca/prep_pivot.htm).
- Jointure : créez une étape de jointure pour combiner les tables de données. Lorsque vous créez une jointure depuis l’option de menu, vous pouvez ajouter manuellement l’autre entrée à la jointure et ajouter vos clauses de jointure. Vous pouvez autrement faire glisser une étape et la déposer (comme ci-dessous) pour lier les fichiers automatiquement. Pour plus d’informations sur la création d’une jointure, consultez la section [Lier vos données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Join).
    
    ![Une étape de flux glissée au-dessus d’une autre étape de flux pour unir ou joindre les étapes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addjoinorunion.png)
    
    Si vous vous connectez à des bases de données qui incluent des tables avec des données relationnelles, vous pouvez également créer une jointure dans le menu du volet Flux. Pour savoir comment lier des tables à l’aide de cette méthode, consultez [Lier des données dans l’étape de saisie](https://help.tableau.com/current/prep/fr-ca/prep_add_input_data.htm#table_relations_joins).
- Union : créez une étape d’union. Ajoutez des tables à l’union en les faisant glisser jusqu’à l’étape et en les déposant sur l’option Ajouter qui s’affiche. Vous pouvez autrement faire glisser et déposer une étape sur une autre étape pour réunir des fichiers. Pour plus d’informations sur la création d’une union, consultez [Réunir vos données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Union).

- Script (Tableau Prep Builder à partir de la version 2019.3.1 et sur le Web) : créez une étape de script pour inclure des scripts R et Python dans votre flux. Les étapes de script ne sont actuellement pas prises en charge dans Tableau Cloud. Pour plus d’informations, consultez [Utiliser des scripts R et Python dans votre flux](https://help.tableau.com/current/prep/fr-ca/prep_scripts.htm).
- Prédiction : utilisez des modèles optimisés par Einstein Discovery pour exécuter des tâches de score en masse d’une prédiction pour les données de votre flux. Pour plus d’informations, consultez [Ajouter les prédictions Einstein Discovery à votre flux](https://help.tableau.com/current/prep/fr-ca/prep_predictions.htm).
- Sortie : Créez une étape de sortie pour enregistrer la sortie dans un fichier d’extrait (.hyper), un fichier .csv, publier la sortie en tant que source de données sur un serveur ou écrire votre sortie de flux dans une base de données.
    
    L’enregistrement des étapes de sortie vers un fichier n’est pas actuellement pris en charge sur le Web. Pour plus d’informations sur les types de sortie, consultez [Enregistrer et partager votre travail](https://help.tableau.com/current/prep/fr-ca/prep_save_share.htm).
- Coller : ajoutez les étapes copiées depuis le même flux. Pour plus d’informations sur le copier-coller d’étapes dans le même flux, consultez [Nettoyer et organiser les données](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm#copy_paste).
- Insérer un flux (Tableau Prep Builder à partir de la version 2019.3.2 et sur le Web)  : ajoutez dans votre flux actuel des étapes de flux qui ont été enregistrées à partir d’un autre flux. Vous pouvez les ajouter à la fin d’une étape ou les insérer entre des étapes existantes. Pour plus d’informations sur l’utilisation des étapes de flux enregistrées dans votre flux, consultez [Créer des étapes de flux réutilisables](https://help.tableau.com/current/prep/fr-ca/prep_copy_reuse_steps.htm#reuse_flows).
    
    **Remarque :** cette option a été ajoutée à ce menu dans Tableau Prep Builder version 2019.4.2. Dans les versions précédentes, vous pouviez ajouter des étapes de flux en utilisant le clic droit ou Ctrl-clic (MacOS) dans l’espace blanc du volet Flux.

### Insérer des étapes

Insérez une étape entre les étapes existantes. Les types d’étapes d’entrée et de sortie ne sont pas disponibles dans ce menu. Les options varient selon la version de votre produit. Si vous utilisez une version antérieure de Tableau Prep Builder, reportez-vous à la section **Version 2019.3.1 et versions antérieures** ci-dessous.

1. Placez le curseur au milieu de la ligne de flux là où vous souhaitez insérer une étape jusqu’à ce que l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) apparaisse. Cliquez ensuite sur l’icône et sélectionnez un type d’étape.
    
    **Remarque :** vos options peuvent être différentes selon la version de votre produit. Par exemple, l’option Insérer un flux a été ajoutée à ce menu dans Tableau Prep Builder version 2019.4.2.
    
    ![Placez le curseur au milieu de la ligne de flux là où vous souhaitez insérer une étape jusqu’à ce que l’icône plus apparaisse, puis cliquez sur l’icône et sélectionnez un type d’étape.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_insert_menu2.png)
2. Sélectionnez un type d’étape :
    
    - Étape de nettoyage : insérez une étape de nettoyage entre les étapes existantes pour effectuer diverses actions de nettoyage. Pour plus d’informations sur les diverses actions de nettoyage que vous pouvez utiliser, consultez [Nettoyer et organiser les données](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm).
    - Nouvelles lignes : générez de nouvelles lignes pour combler les lacunes de votre ensemble de données séquentielles. Pour plus d’informations, consultez [Combler les lacunes dans les données séquentielles](https://help.tableau.com/current/prep/fr-ca/prep_new_rows.htm).
    - Agréger : insérez une étape d’agrégation pour sélectionner des champs existants et modifier leur niveau de détail. Pour plus d’informations, consultez [Agréger et regrouper les données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Group).
    - Permuter : créez une étape de permutation pour effectuer diverses options de permutation, par exemple convertir des données de colonnes en lignes, ou des données de lignes en colonnes. Vous pouvez également configurer une permutation de caractère générique pour ajouter automatiquement de nouvelles données à votre permutation. Pour plus d’informations, consultez la section [Permuter vos données](https://help.tableau.com/current/prep/fr-ca/prep_pivot.htm).
    - Jointure : insérez une étape Jointure entre des étapes existantes. Lorsque vous créez une jointure depuis l’option de menu, vous pouvez ajouter manuellement l’autre entrée à la jointure et ajouter vos clauses de jointure. Vous pouvez autrement faire glisser une étape et la déposer (comme ci-dessous) pour lier les fichiers automatiquement.
        
        ![Une étape de flux glissée au-dessus d’une autre étape de flux pour unir ou joindre les étapes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addjoinorunion.png)
        
        Pour plus d’informations sur la création d’une jointure, consultez la section [Lier vos données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Join).
        
        Si vous vous connectez à des bases de données qui incluent des tables avec des données relationnelles, vous pouvez également créer une jointure dans le menu du volet Flux. Pour savoir comment lier des tables à l’aide de cette méthode, consultez [Lier des données dans l’étape de saisie](https://help.tableau.com/current/prep/fr-ca/prep_add_input_data.htm#table_relations_joins).
    - Union : Insérez une étape Union. Ajoutez des tables à l’union en les faisant glisser jusqu’à l’étape et en les déposant sur l’option Ajouter qui s’affiche. Vous pouvez autrement faire glisser et déposer une étape sur une autre étape pour réunir des fichiers. Pour plus d’informations sur la création d’une union, consultez [Réunir vos données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Union).
    - Script (Tableau Prep Builder à partir de la version 2019.3.1 et sur le Web) : insérez une étape de script pour inclure des scripts R et Python dans votre flux. Les étapes de script ne sont actuellement pas prises en charge dans Tableau Cloud. Pour plus d’informations, consultez [Utiliser des scripts R et Python dans votre flux](https://help.tableau.com/current/prep/fr-ca/prep_scripts.htm).
    - Prédiction : utilisez des modèles optimisés par Einstein Discovery pour exécuter des tâches de score en masse d’une prédiction pour les données de votre flux. Pour plus d’informations, consultez [Ajouter les prédictions Einstein Discovery à votre flux](https://help.tableau.com/current/prep/fr-ca/prep_predictions.htm).
    - Coller : insérez des étapes copiées à partir du même flux entre les étapes existantes. Pour plus d’informations sur le copier-coller d’étapes dans le même flux, consultez [Nettoyer et organiser les données](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm#copy_paste).
    - Insérer un flux (Tableau Prep Builder à partir de la version 2019.3.2 et sur le Web)  : insérez dans votre flux actuel des étapes de flux qui ont été enregistrées à partir d’un autre flux. Vous pouvez les ajouter à la fin d’une étape ou les insérer entre des étapes existantes. Pour plus d’informations sur l’utilisation des étapes de flux enregistrées dans votre flux, consultez [Créer des étapes de flux réutilisables](https://help.tableau.com/current/prep/fr-ca/prep_copy_reuse_steps.htm#reuse_flows).
        
        **Remarque :** cette option a été ajoutée à ce menu dans Tableau Prep Builder version 2019.4.2. Dans les versions précédentes, vous pouviez insérer des étapes de flux en utilisant le clic droit ou Ctrl-clic (MacOS) dans l’espace blanc du volet Flux.

Version 2019.3.1 et versions antérieures

1. Survolez une étape jusqu’à ce que l’icône plus ![Un bouton avec un signe plus.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addicon.png) apparaisse, puis cliquez sur l’icône et sélectionnez un type d’étape. Insérer une étape insère une étape de nettoyage entre les étapes. Toutes les autres options créent une branche à partir du flux.
    
    ![L’option Insérer une étape insère une étape de nettoyage entre les étapes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_insert_menu_2019.3.1b.png)
2. Choisissez l’une des options suivantes :
    
    - Ajouter une branche : Divisez votre flux en plusieurs branches.
    - Insérer une étape : Insérez une étape de nettoyage entre les étapes existantes pour effectuer diverses actions de nettoyage. Pour plus d’informations sur les diverses actions de nettoyage que vous pouvez utiliser, consultez [Nettoyer et organiser les données](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm).
    - Ajouter une agrégation : Créez une étape Agrégation où vous pouvez sélectionner les champs à agréger ou regrouper. Pour plus d’informations, consultez [Agréger et regrouper les données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Group).
    - Ajouter une permutation : Créez une étape Permutation où vous pouvez exécuter diverses options de permutation pour convertir les données de colonne en lignes ou les données de ligne en colonnes. Pour plus d’informations, consultez la section [Permuter vos données](https://help.tableau.com/current/prep/fr-ca/prep_pivot.htm).
    - Ajouter une jointure : Créez une étape Lier où vous pouvez ajouter manuellement l’autre saisie à la jointure et ajouter les clauses de jointure. Vous pouvez autrement faire glisser et déposer une étape pour lier les fichiers. Dans l’exemple suivant, nous faisons glisser l’étape de saisie Orders\_Central et nous la déposons sur Lier :
        
        ![Une étape de flux glissée au-dessus d’une autre étape de flux pour unir ou joindre les étapes.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_addjoinorunion.png)
        
        Pour plus d’informations sur la création d’une jointure, consultez la section [Lier vos données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Join).
        
        Dans Tableau Prep Builder version 2019.1.3 et versions ultérieures, si vous vous connectez à des bases de données qui incluent des tables contenant des données de relation, vous pouvez également créer une jointure dans le menu du volet Flux. Pour savoir comment lier des tables à l’aide de cette méthode, consultez [Lier des données dans l’étape de saisie](https://help.tableau.com/current/prep/fr-ca/prep_add_input_data.htm#table_relations_joins).
    - Ajouter une union : Créez une étape Union. Ajoutez des tables à l’union en les faisant glisser jusqu’à l’étape et en les déposant sur l’option Ajouter qui s’affiche. Vous pouvez autrement faire glisser et déposer une étape sur une autre étape pour réunir des fichiers. Pour plus d’informations sur la création d’une union, consultez [Réunir vos données](https://help.tableau.com/current/prep/fr-ca/prep_combine.htm#Union).
    - Ajouter un script (version 2019.3.1 et ultérieur)  : Créez une étape de script pour inclure des scripts R et Python dans votre flux. Pour plus d’informations, consultez [Utiliser des scripts R et Python dans votre flux](https://help.tableau.com/current/prep/fr-ca/prep_scripts.htm).
    - Ajouter une sortie : sélectionnez cette option pour enregistrer la sortie dans un fichier d’extrait (.hyper) ou un fichier .csv, ou pour publier la sortie en tant que source de données sur un serveur.

## Regrouper des étapes

_Pris en charge dans Tableau Prep Builder à partir de la version 2020.3.3 et dans Tableau Server ou Tableau Cloud à partir de la version 2020.4._

Vous pouvez utiliser l’option Regrouper pour compartimenter des sections de flux volumineux complexes dans des dossiers afin de faciliter le suivi, la résolution des problèmes ou le partage de votre flux avec d’autres personnes. Vous pouvez modifier la couleur du groupe, ajouter une description, copier et coller les étapes regroupées dans d’autres zones de votre flux, ou même, dans Tableau Prep Builder, enregistrer les étapes regroupées dans un fichier sur votre serveur afin de les réutiliser dans d’autres flux.

![Un organigramme complexe avec l’icône du dossier de fichiers Groupe 1 et l’icône du dossier de fichiers Groupe 2 en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupsteps5.png)

#### Exigences pour regrouper les étapes

- Les étapes doivent être directement connectées à une ligne de flux.
- Les étapes ne peuvent être incluses que dans un seul groupe à la fois.
- Les groupes ne peuvent pas être imbriqués.
- Vous pouvez ajouter des étapes à un groupe ou en supprimer à tout moment, tant que vous maintenez les connexions de ligne de flux entre les étapes du groupe. Cela s’applique également à la suppression des étapes d’un flux qui sont déjà incluses dans un groupe. Dans ce scénario, le groupe est automatiquement dégroupé.

### Créer un groupe

Sélectionnez un ensemble d’étapes connectées dans votre flux (vous pouvez également faire glisser des étapes pour sélectionner plusieurs étapes en un seul clic), puis faites un clic droit ou Cmd-clic (MacOS) sur les étapes sélectionnées et sélectionnez Regrouper dans le menu.

![Un diagramme de flux avec un menu déroulant ouvert et « Groupe » visible.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupsteps2.png)

Après avoir créé le groupe, vous pouvez effectuer l’une des opérations suivantes :

- Cliquez sur les flèches doubles pour développer ![Deux flèches diagonales pointant dans des directions opposées.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupsteps4.png)ou réduire le groupe à tout ![Deux flèches pointant l’une vers l'autre en diagonale.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupsteps7.png)moment.
- Ajoutez d’autres étapes au groupe en faisant glisser une étape connectée et en la déposant sur le dossier réduit.
- Supprimez des étapes du groupe. Dans l’état développé, faites un clic droit ou Cntrl-clic (Mac OS) sur une étape et sélectionnez Supprimer du groupe.
    
    **Remarque :** cette option n’est pas disponible si vous essayez de supprimer une étape qui brise la continuité du groupe.
- Dans l’état réduit, faites un clic droit ou Cntrl-clic (MacOS) pour ouvrir le menu et faites votre choix parmi les options suivantes :
    
    ![Un menu sous l’icône d’un dossier de fichiers sélectionné, avec des choix pour ajuster le groupe.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupsteps6.png)
    
    - Renommer : modifiez le nom du groupe.
    - Ajouter une description : entrez une description pour le groupe
    - Modifier la couleur : modifiez la couleur du dossier de groupe. Cela ne changera pas la couleur des étapes individuelles du groupe.
    - Développer le groupe : affichez toutes les étapes du groupe. Vous pouvez également cliquer sur les flèches doubles ![Deux flèches diagonales pointant dans des directions opposées.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_groupsteps4.png) pour développer le groupe.
    - Dégrouper : supprimez toutes les étapes du groupe et supprimez le groupe.
    - Copier : copie le groupe et toutes les étapes du groupe sur votre presse-papiers pour les coller ailleurs dans votre flux. Pour plus d’informations sur l’utilisation du copier-coller, consultez [Copier et coller des étapes](https://help.tableau.com/current/prep/fr-ca/prep_copy_reuse_steps.htm#copy_steps).
    - Enregistrer les étapes sous forme de flux (Tableau Prep Builder uniquement)  : enregistrez vos étapes regroupées localement dans un fichier sur votre ordinateur ou publiez-le sur Tableau Server ou Tableau Cloud pour le partager avec d’autres personnes ou l’utiliser dans d’autres flux. Pour plus d’informations sur l’enregistrement des étapes pour pouvoir les réutiliser, consultez la section [Créer des étapes de flux réutilisables](https://help.tableau.com/current/prep/fr-ca/prep_copy_reuse_steps.htm#reuse_flows).
    - Supprimer : supprime le groupe et toutes les étapes du groupe du flux.
- (version 2021.1.2 et versions ultérieures) Dans l’état développé, faites un clic droit ou Cntrl-clic (MacOS) dans la zone de groupe développée afin d’ouvrir le menu de réduction du groupe ou de dégroupage des étapes.
    
    ![Options « Réduire » et « Dégrouper » dans un processus appelé « Groupe 1 » qui affiche les commandes et les retours, avec une étape appelée « Nettoyage 2 ».](/tableau/current/fr-ca/prep/fr-ca/Img/prep_group_ungroup_menu.png)

## Modifier le thème de couleur du flux

Tableau Prep attribue à chaque étape de votre flux une couleur par défaut. Ce thème de couleur est appliqué au flux entier pour vous aider à suivre vos données tout au long du flux à mesure que vous appliquez les étapes de nettoyage, que vous liez, réunissez ou agrégez les données. Vous savez ainsi quels fichiers sont affectés par vos opérations.

Pour sélectionner un thème de couleur différent pour vos étapes, procédez comme suit :

1. Sélectionnez une ou plusieurs étapes.
2. Faites un clic droit ou Ctrl-clic (MacOS) sur une étape sélectionnée et sélectionnez Modifier la couleur.
    
    ![Le menu contextuel d’une étape du flux avec l’option Modifier la couleur, et une palette de couleurs permettant de modifier la couleur de votre étape est affichée.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_edit_colors.png)
3. Cliquez sur une couleur dans la palette de couleurs pour l’appliquer.

Pour réinitialiser la couleur de l’étape à la couleur par défaut, procédez comme suit :

- Cliquez sur Annuler dans le menu supérieur.
- Cntrl+Z ou Command-Maj-Z (MacOS).
- Sélectionnez les étapes que vous avez modifiées, faites un clic droit sur une étape sélectionnée et sélectionnez Modifier la couleur, puis sélectionnez Réinitialiser la couleur au bas de la palette de couleurs.

## Supprimer des étapes du flux

À tout moment du flux, vous pouvez supprimer des étapes ou des lignes de flux entre les étapes.

**Remarque :** vous ne pouvez pas supprimer les lignes de flux qui entrent dans un groupe d’étapes réduit ou en sortent. Vous devez soit développer le groupe, soit dégrouper les étapes en premier.

- Pour supprimer une étape ou une ligne de flux, sélectionnez l’étape ou la ligne à supprimer, faites un clic droit sur l’élément, puis sélectionnez Supprimer.
- Pour supprimer plusieurs étapes ou lignes de flux, effectuez l’une des opérations suivantes :
    
    - Utilisez votre souris pour faire glisser et sélectionner une section entière du flux. Ensuite, faites un clic droit (ou Ctrl+clic sur MacOS) sur l’une des étapes sélectionnées, puis sélectionnez Supprimer.
    - Appuyez sur Ctrl+A ou Cmd+A (MacOS) pour sélectionner tous les éléments du flux, ou appuyez sur Ctrl+clic ou Cmd+clic (MacOS) pour sélectionner des éléments spécifiques, puis appuyez sur la touche Suppr.

## Ajouter des descriptions aux étapes du flux et aux actions de nettoyage

À mesure que vous créez votre flux et effectuez diverses opérations de nettoyage, vous pouvez souhaiter ajouter une description. Elle aidera les autres utilisateurs, qui examineront ou exploiteront votre flux ultérieurement, à mieux comprendre vos étapes. Vous pouvez ajouter une description à n’importe quelle étape individuelle de votre flux directement dans le volet Flux, à tout groupe d’étapes, ou à toute action de nettoyage dans le volet Modifications afin de fournir un contexte supplémentaire pour vos modifications. La description peut contenir jusqu’à 200 caractères.

Pour plus d’informations sur l’affichage de vos modifications dans le volet Modifications, consultez la section [Afficher vos modifications](https://help.tableau.com/current/prep/fr-ca/prep_clean.htm#changes_pane).

### Ajouter une description aux étapes du flux

Lorsque vous ajoutez une description, une icône ![L’icône Description affichée sous la forme d’une bulle.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_description_icon.png) de message est ajoutée sous l’étape. Cliquez sur l’icône pour afficher ou masquer le texte de la description dans le volet Flux.

1. Dans le volet Flux, sélectionnez une étape.
2. Effectuez l’une des actions suivantes :
    
    - Faites un clic droit ou Ctrl-clic (MacOS) sur l’étape, puis sélectionnez Ajouter une description dans le menu.
        
        ![Le menu contextuel d’une étape de flux Tableau Prep avec l’option Ajouter une description en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_description.png)
    - Double-cliquez sur le champ de nom dans l’étape, puis cliquez sur Ajouter une description.
        
        ![Un flux Tableau Prep affichant la zone de texte permettant de saisir une description pour une étape de flux dans le volet Flux.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_description5.png)
3. Entrez votre description dans la zone de texte.
    
    ![La zone de texte de description d’une étape de flux.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_description2.png)
4. Cliquez en-dehors de la zone de texte ou appuyez sur Entrée pour appliquer vos modifications. Par défaut, la description s’affiche sous l’étape. Pour masquer la description, cliquez sur l’icône de message ![L’icône Description affichée sous la forme d’une bulle.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_description_icon.png).
5. Pour modifier ou supprimer la description, faites un clic droit (ou Ctrl+clic sur MacOS) sur l’étape ou la description. Ensuite, à partir du menu, sélectionnez Modifier la description ou Supprimer la description.
    
    ![Le menu contextuel d’une étape de flux Tableau Prep avec l’option Modifier une description en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_description3.png)

### Ajouter une description à une entrée modifiée

Vous pouvez ajouter une description à une entrée dans le volet Modifications à partir de Tableau Prep Builder version 2019.1.1 et sur le Web.

1. Sélectionnez une étape dans le volet de flux.
2. Ouvrez le volet Modifications ou l’onglet Modifications.
3. Faites un clic droit ou Ctrl-clic (MacOS) sur une entrée dans le volet Modifications et sélectionnez Ajouter une description.
    
    ![Le volet Modifications dans un flux affichant un menu contextuel, avec l’option « Ajouter une description » en surbrillance.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_change_description.png)
4. Entrez une description pour l’action de modification.
    
    ![Le volet Modifications affichant une entrée en surbrillance et une zone de texte ouverte dans laquelle vous pouvez saisir une description.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_change_description2.png)
    
    La description apparaît sous le texte généré pour la modification avec une icône de commentaire ![L’icône Description affichée sous la forme d’une bulle.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_description_icon.png).
    
    ![Le volet Modifications affichant une entrée en surbrillance et une description de la modification.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_change_description3.png)
5. Pour modifier ou supprimer la description, faites un clic droit (ou Ctrl+clic sur MacOS) sur l’élément à modifier, puis sélectionnez Modifier la description ou Supprimer la description.

## Réorganiser la disposition de votre flux

_Pris en charge dans Tableau Prep Builder à partir de la version 2019.2.2 et dans Tableau Server ou Tableau Cloud à partir de la version 2020.4._

Lorsque vous créez un flux, Tableau Prep Builder utilise une disposition par défaut. Chaque flux organise et traite vos données de gauche à droite, avec les étapes de saisie commençant à l’extrême gauche de l’espace de travail, et les étapes de sortie se terminant à droite de cet espace. Cependant, si vous créez des flux importants et complexes, ils peuvent rapidement devenir difficiles à suivre.

Vous pouvez nettoyer la disposition de votre flux en sélectionnant et en déplaçant des étapes afin de l’organiser de manière logique pour vous. Par exemple, vous pouvez fixer des lignes de flux croisées, déplacer des étapes de votre flux pour nettoyer l’espace blanc supplémentaire, ou réorganiser les étapes de votre flux afin de montrer une séquence claire d’événements.

Par exemple, le flux suivant est déroutant et difficile à suivre :

![Un organigramme avec les étapes de nettoyage et de préparation des données.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_messy_flow.png)

Pour nettoyer ce flux, sélectionnes et faites glisser les étapes vers le haut, le bas, la gauche ou la droite, puis déposez-les à un nouvel emplacement dans l’espace de travail. Les étapes du flux ne peuvent pas être déplacées dans une position qui perturbe le flux du processus de gauche à droite. Par exemple, vous ne pouvez pas faire glisser une étape d’union positionnée avant une étape de jointure vers une position qui se trouve après cette étape de jointure dans le flux.

Lorsque vous faites glisser des étapes du flux vers un emplacement autorisé, une zone orange s’affiche. Si l’emplacement n’est pas autorisé, aucune zone orange ne s’affiche et les étapes reviennent à leur emplacement d’origine lorsque vous essayez de les déposer.

Pour déplacer des étapes dans votre flux, procédez comme suit :

1. Dans le volet Flux, sélectionnez les étapes que vous souhaitez déplacer. Vous pouvez cliquer sur une étape spécifique, la faire glisser pour sélectionner plusieurs étapes, ou faire un Ctrl-clic ou Cmd-clic (MacOS) pour sélectionner des étapes qui ne sont pas adjacentes.
2. Glissez-déposez les étapes vers le nouvel emplacement.
    
    **Remarque :** si les mouvements de réorganisation que vous effectuez ne vous conviennent pas, vous pouvez cliquer sur Annuler dans le menu du haut pour les annuler. Cependant, si vous effectuez des actions de nettoyage entre les étapes de déplacement, vous pouvez également annuler ces actions. L’option Annuler annule vos actions dans l’ordre dans lequel vous les avez effectuées.

Voir la réorganisation des étapes du flux en action

L’exemple suivant montre la réorganisation d’un flux par glisser-déposer.

## Utiliser l’outil de navigation de flux

Lorsque vous travaillez avec des flux volumineux, il peut être difficile de faire défiler la liste d’avant en arrière pour rechercher une zone particulière du flux et y revenir. L’outil de navigation de flux facilite cette tâche. Le navigateur de flux est une version miniature de votre flux qui apparaît dans le coin inférieur droit de l’espace de travail.

![Un organigramme qui affiche les transformations de données pour diverses sources de données dans Tableau Prep.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_navigator.png)

Cliquez dans n’importe quelle zone du graphique pour accéder à cette zone de votre flux ou utilisez les options de la barre d’outils ![Une barre d’outils avec des commandes de zoom à 100 %.](/tableau/current/fr-ca/prep/fr-ca/Img/prep_flow_nav_toolbar.png) suivante pour naviguer :

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Option de la barre d’outils</th><th>Description</th></tr><tr><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_flow_nav_hide.png" alt="Une icône de flèche vers le bas."></td><td>Réduisez le diagramme du navigateur de flux. À l’état réduit, il se peut que vous ne voyiez que l’indicateur de pourcentage. Survolez simplement cette zone pour développer la barre d’outils et cliquez sur la flèche <img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_flow_nav_show.png" alt="Une flèche pointant vers le haut qui, lorsqu’on clique dessus, développe le graphique du navigateur de flux."> vers le haut pour développer à nouveau le diagramme.</td></tr><tr><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_flow_nav_show.png" alt="Une flèche pointant vers le haut qui, lorsqu’on clique dessus, développe le graphique du navigateur de flux."></td><td>Développez le diagramme du navigateur de flux.</td></tr><tr><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_flow_nav_fit.png" alt="L’icône de taille pour modifier votre flux afin de l’adapter à votre écran."></td><td>Modifiez la taille de votre flux pour l’adapter à votre écran.</td></tr><tr><td><img src="https://help.tableau.com/current/prep/fr-ca/Img/prep_flow_nav_percentage.png" alt="Un signe moins, un signe plus et un pourcentage numérique pour ajuster le zoom sur l’espace de travail de votre flux."></td><td>Effectuez un zoom avant ou arrière sur votre flux. Vous pouvez cliquer sur l’indicateur de pourcentage pour rétablir la vue à 100&nbsp;%.</td></tr></tbody></table>