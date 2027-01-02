---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ea62dea55ed69f05da40e7405a49784463bc52397b528a792bdd0400900948d
title: Types de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 713012018f477cac3823615900a2f3702513474c68cbc903e0d0f7fe39342c7e
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Types de données

Tous les champs d’une source de données possèdent un type de données. Le type de données représente le type d’informations stockées dans ce champ, par exemple des entiers (410), des dates (23/01/2025) et des chaînes (« Belgique »). Le type de données d’un champ est identifié dans le volet **Données** par l’une des icônes ci-dessous.

## Icônes de types de données dans Tableau

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Icône</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Type de données</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/symbol_text.png" style="text-align: center;" alt="Valeurs texte ou chaîne de caractères."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valeurs texte (chaîne de caractères)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/symbol_date.png" style="text-align: center;" alt="Icône Valeurs de date."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valeurs de date</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/symbol_datetime.png" alt="Valeurs de date et d’heure."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valeurs de date et d’heure</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/symbol_number.png" style="text-align: center;" alt="Valeurs numériques."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valeurs numériques (entier ou décimal)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/symbol_bool.png" style="text-align: center;" alt="Icône booléen true."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valeurs booléennes (relationnelles uniquement)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/geoicon.png" style="text-align: center;" alt="Icône de globe indiquant qu’un rôle géographique s’applique au champ."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valeurs géographiques (utilisées dans les cartes)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Rôle d’image (utilisé avec les URL de liens d’image)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="Icône de groupement du groupe Schema Viewer."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Groupe de groupements (utilisé avec <a href="https://help.tableau.com/current/public/desktop/fr-ca/clustering.htm" target="_blank" class="xref">Rechercher des groupements dans les données</a>)</td></tr></tbody></table>

Vous pouvez modifier le type de données pour un champ dans la page **Source de données** ou dans le volet **Données**.

## Modifier le type de données pour un champ dans la page Source de données

Parfois, Tableau interprète incorrectement le type de données d’un champ. Par exemple, Tableau peut interpréter un champ contenant des dates comme un type de données Entier au lieu d’un type de champ Date.

Vous pouvez changer le type de données d’un champ qui faisait partie de la source de données d’origine (par opposition à un champ calculé créé dans Tableau) dans la page **Source de données**.

1. Cliquez sur l’icône de type de données pour le champ (comme montré dans la table ci-dessus).
2. Choisissez un nouveau type de données dans la liste déroulante :
    
    ![Liste déroulante Type de données avec une chaîne et des options par défaut sélectionnées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/datatype0.png)

**Conseil :** veillez à modifier les types de données avant de créer un extrait. Sinon, vos données risquent d’être imprécises. Par exemple, si un champ à virgule flottante dans la source de données d’origine est interprété comme entier par Tableau et que vous créez un extrait avant d’avoir modifié le type de données du champ, le champ à virgule flottante résultant dans Tableau sera partiellement tronqué.

Pour plus d’informations sur la modification des types de données dans la page Source de données, reportez-vous à la [Page Source de données](https://help.tableau.com/current/public/desktop/fr-ca/environment_datasource_page.htm).

## Modifier le type de données pour un champ dans le volet Données

Pour modifier le type de données d’un champ dans le volet Données, cliquez sur l’icône du type de champ à gauche du nom du champ, puis choisissez un nouveau type de données dans la liste déroulante.

![Un menu déroulant affiche les types de données pour un champ, avec la chaîne sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/datatype2.png)

## Modifier le type de données pour un champ dans la vue

Pour modifier le type de données dans une vue, cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le champ dans le volet Données, sélectionnez Changer le type de données, puis sélectionnez le type de données approprié dans la liste déroulante.

![menu déroulant où sont sélectionnées l’option Modifier le type de données et les sous-options de chaîne et par défaut.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/datatype1.png)

**Remarque :** Les données de votre base de données peuvent parfois être trop précises pour les capacités de modélisation de Tableau. Lorsque vous ajoutez ces valeurs à la vue, un avertissement de précision s’affiche dans le coin droit de la barre d’état. Consultez [Informations de la barre d’état](https://help.tableau.com/current/public/desktop/fr-ca/environment_workspace.htm#StatusBar).

## Types de données mixtes dans les données des fichiers

La plupart des colonnes d’un fichier Microsoft Excel, Microsoft Access ou CSV (valeur séparée par des virgules) contiennent des valeurs du même type de données (booléens, dates, nombres et texte). Lorsque vous êtes connecté au fichier, Tableau crée un champ dans la zone appropriée du volet Données pour chaque colonne. Les valeurs de date et de texte sont des dimensions et les nombres sont des mesures.

Toutefois, les fichiers auxquels vous vous connectez peuvent inclure des colonnes présentant des types de données mixtes, par exemple des nombres et du texte, ou des nombres et des dates. Lorsque vous vous connectez au fichier, la colonne Valeur mixte est mappée à un champ possédant un type de données unique dans Tableau. Par conséquent, une colonne contenant des nombres et des dates peut être mappée comme type de données Nombre (ce qui en fait une mesure) ou comme type de données Date (dans quel cas Tableau la traite comme une dimension).

Tableau détermine comment associer des colonnes de valeurs mixtes à des types de données par types de données des 10 000 premières lignes dans une source de données Excel, et des 1024 premières lignes dans une source de données CSV. Par exemple, si la majorité des 10 000 premières lignes contient des valeurs de texte, la colonne entière est mappée pour utiliser le type de données Texte.

**Remarque :** Les cellules vides créent également des colonnes Valeur mixte car leur mise en forme est différente du texte, des dates ou des nombres.

Lorsque Tableau détermine un type de données pour chaque champ, si les valeurs d’un champ ne correspondent pas à ce type de données, Tableau traite le champ de différentes manières, selon le type de données. Par exemple, Tableau remplit parfois ces champs avec des valeurs nulles, comme montré dans le tableau suivant :

| Type de données mappées | Traitement des autres types de données dans le champ. |
| --- | --- |
| Texte | Les dates et les nombres sont traités comme du texte. Les valeurs nulles ne sont pas créées. |
| Dates | Le texte est traité comme une valeur nulle. Un nombre est traité comme le jour dans l’ordre numérique à partir du 01/01/1900. |
| Nombres | Le texte est traité comme une valeur nulle. Une date est traitée comme le nombre de jours depuis le 01/01/1900. |
| Booléen | Le texte, les dates et les nombres sont traités comme des valeurs nulles. |

Si l’utilisation de champs basés sur des colonnes de valeurs mixtes complique l’analyse de vos données, vous pouvez effectuer l’une des opérations suivantes :

- mettre en forme les cellules vides dans votre source de données de base afin de les faire correspondre au type de données de la colonne;
- Créer une colonne ne contenant pas de valeurs mixtes.