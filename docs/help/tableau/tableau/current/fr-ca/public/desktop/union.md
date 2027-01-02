---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f12c11042d5e39e65d0468b484a844b2d6e029a86f2cfc3db64bcfa558fa8d15
title: Réunir vos données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/union.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/union.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 111b3ab83a171335f7e09c00be35376553f2e6266b988543af1dd37515807313
description: Union tables to append rows from one table to another in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Réunir vos données

Vous pouvez réunir vos données pour combiner deux tables ou plus en ajoutant des valeurs (lignes) d’une table vers l’autre. Pour unir vos données dans la source de données Tableau, les tables doivent provenir de la même connexion.

## Connecteurs pris en charge

Si votre source de données prend en charge l’union, l’option Nouvelle union s’affiche dans le volet gauche de la page Source de données après que vous vous êtes connecté aux données. Les connecteurs pris en charge peuvent varier entre Tableau Desktop, Tableau Server et Tableau Cloud.

![Le volet Connexions avec l’icône Nouvelle Union en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_new_union.png)

Pour des résultats optimaux, les tables que vous combinez à l’aide d’une union doivent avoir la même structure. C’est-à-dire que chaque table doit comporter le même nombre de champs, et les champs connexes doivent avoir des noms de champs et des types de données correspondants.

Par exemple, supposons que les informations d’achats de clients suivantes soient stockées dans trois tables, séparées par mois. Les noms des tables sont "Mai2016", "Juin2016" et "Juillet2016".

<table><tbody><tr><td><p><b>Mai2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Jour</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Client</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Achats</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Type</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Crédit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">6</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Crédit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">Juan</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">1</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #ffdab9;">Crédit</td></tr></tbody></table></td><td><p><b>Juin2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Jour</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Client</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Achats</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Type</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Crédit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Cash</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">Sam</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">2</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b0e0e6;">Crédit</td></tr></tbody></table></td><td><p><b>Juillet2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Jour</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Client</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Achats</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Type</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Crédit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Cash</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">21</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">Jim</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #dcdcdc;">Cash</td></tr></tbody></table></td></tr></tbody></table>

Une union de ces tables crée l’unique table suivante comportant toutes les lignes de toutes les tables.

**Union**

| Jour | Client | Achats | Type |
| --- | --- | --- | --- |
| 4 | Lane | 5 | Crédit |
| 10 | Chris | 6 | Crédit |
| 28 | Juan | 1 | Crédit |
| 1 | Lisa | 3 | Crédit |
| 28 | Isaac | 4 | Cash |
| 28 | Sam | 2 | Crédit |
| 2 | Mario | 2 | Crédit |
| 15 | Wei | 1 | Cash |
| 21 | Jim | 7 | Cash |

## Réunir des tables manuellement

Utilisez cette méthode pour unir manuellement des tables distinctes. Cette méthode vous permet de déplacer les tables individuelles du volet gauche sur la page Source de données et dans la boîte de dialogue Union.

### Pour réunir des tables manuellement

1. Dans la page Source de données, double-cliquez sur Nouvelle union pour configurer l’union.
    
    ![Sous une liste de feuilles, l’icône Nouvelle Union (une table avec un engrenage) est mise en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_union_new.png)
2. Déplacez une table du volet gauche sur la boîte de dialogue Union.
    
    ![Un curseur faisant glisser une table dans le volet Connexion de la boîte de dialogue Union.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_union_firsttable.png)
3. Sélectionnez une autre table du volet gauche et déplacez-la directement sous la première table.
    
    ![Un curseur fait glisser une deuxième table dans le volet Connexion de la boîte de dialogue Union.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_union_multipletables.png)
    
    **Conseil :** Pour ajouter plusieurs tables à une union en même temps, appuyez sur **Maj** ou **Ctrl** (**Maj** ou **Cmd** sur Mac), sélectionnez les tables à unir dans le volet de gauche, puis faites-les glisser directement sous la première table.
4. Cliquez sur Appliquer ou sur OK pour unir les données.

## Réunir des tables en utilisant la recherche avec caractères génériques (Tableau Desktop)

Utilisz cette méthode pour configurer les critères de recherche pour inclure automatiquement des tables dans votre union. Utilisez le caractère générique, c’est-à-dire l’astérisque (\*), pour faire correspondre une séquence ou une série de caractères dans les noms de classeurs et de feuilles de calcul Excel, les noms des classeurs et des feuilles de calcul Google Sheets, les noms des fichiers texte, les noms de fichiers JSON, les noms de fichiers .pdf et les noms de tables de base de données.

Lorsque vous travaillez avec des données Excel, de fichier texte, de fichier JSON et de fichier .pdf, vous pouvez également recourir à cette méthode pour unir des fichiers entre des dossiers et unir des feuilles de calcul entre des classeurs. La recherche est étendue à la connexion sélectionnée. La connexion et les tables disponibles dans une connexion sont affichées dans le volet gauche de la page Source de données.

### Pour réunir des tables avec le caractère générique pour la recherche

1. Dans la page Source de données, double-cliquez sur Nouvelle union pour configurer l’union.
    
    ![Sous une liste de feuilles, l’icône Nouvelle Union (une table avec un engrenage) est mise en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_union_new.png)
2. Cliquez sur Caractère générique (automatique) dans la boîte de dialogue Union.
    
    ![La boîte de dialogue Union et un caractère générique (automatique) en surbrillance. ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_pattern_new.png)
3. Entrez les critères de recherche que Tableau doit utiliser pour trouver les tables à inclure dans l’union.
    
    ![La boîte de dialogue Union configurée sur Inclure les feuilles ayant des correspondances avec des caractères génériques pour 2016.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_pattern_pattern.png)
    
    Par exemple, vous pouvez entrer **\*2016** dans la zone de texte Inclure pour unir les tables dans les feuilles de calcul Excel dont le nom se termine par « 2016 » . Un critère de recherche comme celui-ci entraînera l’union des tables May2016, June2016 et July2016 (feuilles de calcul Excel), à partir de la connexion sélectionnée. Dans ce cas, la connexion s’appelle Sales et la connexion au classeur Excel contenant les feuilles de calcul souhaitées se trouvait dans le dossier quarter\_3 du répertoire Sales (p.ex., Z :\\sales\\quarter\_3).
4. Cliquez sur Appliquer ou sur OK pour unir les données.

### Développer la recherche pour trouver plus de données Excel, texte, JSON et .pdf

Les tables initialement disponibles à unir font partie de la connexion que vous avez sélectionnée. Pour unir d’autres tables qui se trouvent en dehors du dossier actuel (pour des fichiers Excel, texte, JSON et .pdf) ou dans un autre classeur (pour les feuilles de calcul Excel), sélectionnez une ou les deux cases de la boîte de dialogue Union pour élargir les critères de recherche.

Par exemple, supposons que vous souhaitez unir toutes les feuilles de calcul Excel dont le nom se termine par « 2016 » hors du dossier actuel. La connexion initiale est faite vers un classeur Excel situé dans le même répertoire que celui de l’exemple ci-dessus , Z :\\sales\\quarter\_3.

![La boîte de dialogue Union affichant les options de configuration pour les correspondances avec des caractères génériques.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_pattern_pattern_expand.png)

- **Inclure :** Si vous entrez **\*2016** dans la zone de texte Inclure et que vous laissez les critères de recherche suivants de la boîte de dialogue tels quels, Tableau recherche toutes les feuilles de calcul Excel dont le nom se termine par « 2016 » dans le dossier actuel.
    
    Dans le diagramme ci-dessous, l’élément mis en surbrilance en jaune représente l’emplacement actuel, c’est-à-dire le classeur Excel pour lequel vous avez créé une connexion dans le dossier « quarter\_3 ». La zone verte représente les tables appartenant aux classeurs et feuilles de calcul qui sont unis en tant que le résultat de ce critère de recherche.
    
    ![Le visuel d’une structure de fichier. Deux fichiers sont mis en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_pattern_default.png)
- **Recherche Inclure + Étendre aux sous-dossiers :** Si vous saisissez **\*2016** dans la zone de texte Inclure et cochez la case Étendre la recherche aux sous-dossiers, Tableau effectue ce qui suit :
    
    - Recherche toutes les feuilles de calcul Excel dont le nom se termine par « 2016 » dans le dossier actuel.
    - Recherche les feuilles de calcul Excel supplémentaires dont le nom se termine par « 2016 » qui se trouvent dans les classeurs Excel dans les sous-dossiers du dossier « quarter\_3 ».
    
    Dans le diagramme ci-dessous, l’élément mis en surbrillance en jaune représente l’emplacement actuel, c’est-à-dire le classeur Excel pour lequel vous avez créé une connexion dans le dossier « quarter\_3 ». La zone verte représente les tables appartenant aux classeurs et feuilles de calcul qui sont unis en tant que le résultat de ce critère de recherche.
    
    ![Le visuel d’une structure de fichier. Tous les fichiers sous Trimestre 3 sont mis en surbrillance. ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_pattern_subfolders.png)
- **Recherche Inclure + Étendre au dossier parent :** Si vous saisissez **\*2016** dans la zone de texte Inclure et cochez la case Étendre la recherche au dossier parent, Tableau effectue ce qui suit :
    
    - Recherche tous les classeurs Excel qui se terminent par « 2016 » dans le dossier actuel « quarter\_3 »
    - Recherche les classeurs Excel supplémentaires qui se terminent par « 2016 » et qui se trouvent dans les dossiers parallèles du dossier « quarter\_3 ». Dans cet exemple, « quarter\_4 » est le dossier parallèle.
    
    Dans le diagramme ci-dessous, l’élément mis en surbrillance en jaune représente l’emplacement actuel, c’est-à-dire le classeur Excel pour lequel vous avez créé une connexion dans le dossier « quarter\_3 ». Les zones vertes représentent les tables appartenant au classeur et aux feuilles de calcul qui sont réunies en tant que le résultat de ce critère de recherche.
    
    ![Le visuel d’une structure de fichier. Deux fichiers sous Trimestre 3 sont mis en surbrillance et un fichier est sélectionné sous Trimestre 4.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_pattern_parent.png)

- **Inclure + Étendre la recherche aux sous-dossiers + Étendre la recherche au dossier parent :** Si vous entrez **\*2016** dans la zone de texte Inclure et sélectionnez les cases Étendre la recherche aux sous-dossiers et Étendre la recherche au dossier parent, Tableau effectue ce qui suit :
    
    - Recherche tous les classeurs Excel qui se terminent par « 2016 » dans le dossier actuel « quarter\_3 »
    - Recherche des classeurs Excel supplémentaires situés dans les sous-dossiers du dossier actuel, « quarter\_3 »
    
    - Recherche des classeurs Excel supplémentaires situés dans les dossiers parallèles et les sous-dossiers de « quarter\_3 ». Dans cet exemple, « trimestre\_4 » correspond au dossier parallèle.
    
    Dans le diagramme ci-dessous, l’élément mis en surbrillance en jaune représente l’emplacement actuel, c’est-à-dire le classeur Excel avec lequel vous avez créé une connexion. La zone verte représente les tables appartenant au classeur et aux feuilles de calcul qui sont réunies en tant que le résultat de ce critère de recherche.
    
    ![Le visuel d’une structure de fichier. Tous les fichiers sous Trimestre 3 et Trimestre 4 sont mis en surbrillance. ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_pattern_subfolders_parent.png)

**Remarque :** lorsque vous travaillez avec des données Excel, la recherche par caractère générique comprend des plages nommées, mais exclut les tables retrouvées par l’interpréteur de données.

## Renommer, modifier ou supprimer des unions

Effectuez des tâches d’union simple directement dans l’espace de travail de la page Source de données.

Pour renommer une union

1. Double-cliquez sur la table logique contenant les tables physiques réunies.
2. Double-cliquez sur la table réunie dans l’espace de travail de la couche physique.
3. Entrez un nouveau nom pour l’union.
    
    ![Un curseur a mis en surbrillance le nom de la table, afin qu’elle puisse être renommée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_union_rename.png)

Pour ajouter ou supprimer des tables dans une union

1. Double-cliquez sur la table logique contenant les tables physiques réunies.
2. Cliquez sur la flèche déroulante de l’union puis sélectionnez **Modifier l’union**.
3. Vous pouvez faire glisser des tables supplémentaires que vous souhaitez réunir depuis le volet de gauche, ou pointer sur une table jusqu’à ce que l’icône Supprimer s’affiche, puis cliquer sur l’icône pour supprimer la table.
    
    ![Une liste de tables dans une union est répertoriée. À côté de May2016, le curseur pointe sur l’icône Supprimer.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_union_customize.png)
4. Cliquez sur Appliquer ou sur OK pour terminer l’opération.

Pour supprimer une union

- Double-cliquez sur la table logique contenant les tables physiques réunies, puis cliquez sur la flèche déroulante d’union et sélectionnez **Supprimer**.
    
    ![Le menu déroulant à côté d’Achats affiche une liste d’options. « Supprimer » est mis en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_union_remove.png)

## Concordance des noms de fichiers ou organisation des champs

Les tables dans une union sont combinées par correspondance des noms de champs. Lorsque vous travaillez avec des données Excel, Google Sheets, de fichier texte, de fichier JSON ou de fichier .pdf, s’il n’y a pas de noms de champs correspondants (ou si vos tables ne contiennent pas d’en-têtes de colonnes), vous pouvez indiquer à Tableau de combiner les tables selon l’ordre des champs dans les données sous-jacentes en créant l’union puis en sélectionnant l’option **Générer des noms de fichiers automatiquement** dans le menu déroulant de l’union.

![Le menu déroulant à côté d’Achats affiche une liste d’options. « Générer automatiquement les noms de champs » est mis en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_union_generatefieldnames.png)

## Métadonnées relatives aux unions

Après que vous avez créé une union, des champs supplémentaires concernant l’union sont générés et ajoutés à la grille. Les nouveaux champs fournissent des informations sur la provenance des valeurs d’origine dans l’union, y compris les noms des fiches et des tables. Ces champs sont utiles lorsque des informations uniques essentielles à votre analyse sont intégrées dans le nom de la feuille ou de la table.

Par exemple, les tables utilisées dans l’exemple ci-dessus comportent des informations uniques de mois et d’année stockées dans le nom de la table plutôt que dans les données elles-mêmes. Dans ce cas, vous pouvez utiliser le champ Nom de la table qui est généré par l’union pour accéder à ces informations et les utiliser dans votre analyse.

![Une table avec une vue rapprochée des colonnes Nom de la feuille et Nom de la table.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/union_metadata.png)

Si une plage nommée est utilisée dans l’union, les valeurs nullrd s’affichent sous le champ **Feuille**.

**Remarque :** Vous pouvez utiliser les champs générés par une union, par exemple, **Feuille** et **Nom de la table**, comme clés de jointure. Vous pouvez utiliser une table réunie dans une jointure avec une autre table ou une table réunie.

## Fusionner des champs discordants dans l’union

Lorsque les noms des champs dans l’union ne concordent pas, les champs dans l’union contiennent des valeurs nulles. Vous pouvez fusionner les champs non concordants en un seul champ à l’aide de l’option de fusion pour supprimer les valeurs nulles. Lorsque vous utilisez l’option de fusion, les champs d’origine sont remplacés par un nouveau champ qui affiche la première valeur non-nulle pour chaque ligne dans les champs non concordants.

Vous pouvez également créer votre propre calcul ou, si possible, modifier les données sous-jacentes pour combiner les champs non concordants.

Pa exemple, supposons qu’une quatrième table, "Août2016", est ajoutée aux données sous-jacentes. Au lieu du "Client" standard, elle contient une version abrégée appelée "Cl.".

<table><tbody><tr><td><b>Août2016</b><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Jour</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cl.</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Achats</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Type</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Maria</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Crédit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kathy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Crédit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vijay</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Cash</td></tr></tbody></table></td></tr></tbody></table>

Une union de ces tables crée une seule table comportant toutes les lignes de toutes les tables, avec plusieurs valeurs nulles. Vous pouvez utiliser l’option de fusion pour combiner les champs de client connexes dans un seul champ.

<table><tbody><tr><td><p><b>Union</b> (avec valeurs nulles)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Jour</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #b4c8b3;">Client</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Achats</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Type</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Cl.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cash</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vijay</td></tr></tbody></table></td><td><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/union_arrow.png" alt="Une grosse flèche vers la droite."></p></td><td><p><b>Union</b> (avec des colonnes qui ont été fusionnées)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Jour</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Achats</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Type</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Client, Cl.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lane</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Chris</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Juan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lisa</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Isaac</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Sam</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Mario</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Wei</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cash</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Jim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crédit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cash</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b4c8b3;">Vijay</td></tr></tbody></table></td></tr></tbody></table>

Après avoir fusionné les champs, vous pouvez utiliser le champ généré à partir de la fusion en un tableau croisé dynamique ou une division, ou utiliser les champs comme clé de jointure. Vous pouvez également modifier le type de données du champ généré à partir d’une fusion.

Pour fusionner des champs discordants

1. Sélectionnez deux colonnes ou plus dans la grille.
2. Cliquez sur la flèche déroulante dans la colonne et sélectionnez **Fusionner des champs discordants**.

Pour supprimer une fusion

- Cliquez sur la flèche déroulante de la colonne dans le champ fusionné puis sélectionnez **Supprimer la fusion**.

## Vue d’ensemble : Utilisation des unions

### Tableau Desktop et création Web (Tableau Cloud et Tableau Server)

- Vous pouvez utiliser une table réunie dans une jointure.
- Vous pouvez utiliser une table réunie dans une jointure avec une autre table réunie.
- Les champs générés par une union, Feuille et Nom de la table, peuvent être utilisés comme clé de jointure.
- Si une plage nommée est utilisée dans l’union, les valeurs nulles s’affichent sous le champ Feuille.
- Le champ généré à partir d’une fusion peut être utilisé dans une permutation.
- Le champ généré à partir d’une fusion peut être utilisé comme clé de jointure.
- Le type de données du champ généré à partir d’une fusion peut être modifié.
- Réunissez les tables de la même connexion. Cela signifie que vous ne pouvez pas réunir des tables provenant de différentes bases de données.

### Tableau Desktop uniquement

- Lorsque vous travaillez avec des données Excel, la recherche par caractère générique comprend des plages nommées, mais exclut les tables retrouvées par l’interpréteur de données.
- Le champ généré à partir d’une fusion peut être utilisé dans un tableau croisé dynamique ou une division.
- Pour unir un fichier JSON, ce dernier doit avoir une extension .json, .txt ou .log. Pour plus d’informations sur l’utilisation de données JSON, consultez [Fichier JSON](https://help.tableau.com/current/public/desktop/fr-ca/examples_json.htm).
- Lorsque vous utilisez une recherche par caractère générique pour réunir des tables dans un fichier .pdf, le résultat de l’union englobe les pages qui ont été numérisées dans le fichier .pdf initial auquel vous vous êtes connecté. Pour plus d’informations sur l’utilisation de données dans des fichiers .pdf, consultez [Fichier PDF](https://help.tableau.com/current/public/desktop/fr-ca/examples_pdf.htm).
- Les procédures stockées ne peuvent pas faire l’objet d’une union.
- Lorsque vous travaillez avec des données de base de données, vous pouvez convertir votre union en SQL personnalisé.