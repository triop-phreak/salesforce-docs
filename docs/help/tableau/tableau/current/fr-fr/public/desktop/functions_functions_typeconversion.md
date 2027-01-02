---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9075e291c8fa9d8d948322f3a6f1bf1267af20178f6f05cc27c134b3c1302c8
title: Conversion de type
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/functions_functions_typeconversion.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/functions_functions_typeconversion.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be0bbd77d1537bc225c6ffc1db2e13246458568384a3dec8792b954b95dd8c53
description: Reference for type conversion functions that cast fields between data types.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Conversion de type

Cet article présente les fonctions de conversion de type et leurs utilisations dans Tableau. Il montre également comment créer un calcul de conversion de type à l’aide d’un exemple.

## Pourquoi utiliser des fonctions de conversion de type

Les fonctions de conversion de type vous permettent de convertir des champs d’un type de données en un autre. Par exemple, si un champ comporte des informations de date avec un type de données chaîne, vous ne pourrez pas utiliser ce champ dans les calculs de date à moins que le champ ne soit converti (modifié) en un type de données date.

Par exemple, pour utiliser un champ de date de chaîne dans une fonction DATEDIFF, vous devez également utiliser une conversion de type de date :

`DATEDIFF('day', [Date Field], DATE([String Date Field]) )`

Si la fonction DATE ne modifie pas le type de données, vous obtenez une erreur indiquant que « DATEDIFF est appelé avec (chaîne, date, chaîne) ».

![Un message d’erreur de calcul montrant une erreur de conversion de type](/tableau/current/fr-fr/public/desktop/fr-fr/Img/function_typeconversion_error.png)

> [!TIP]
> 
> **Conseil** : les champs ont la valeur par défaut [Types de données](https://help.tableau.com/current/public/desktop/fr-fr/datafields_typesandroles_datatypes.htm) dans le volet Données. Dans de nombreux cas, vous n’avez pas du tout besoin d’utiliser une fonction de conversion de type. Vous pouvez modifier le type de données du champ en cliquant sur l’icône. Dans certains cas toutefois, il peut être utile de modifier le type de données uniquement pour un calcul spécifique, sans quoi Tableau ne sera pas nécessairement en mesure de convertir correctement le contenu du champ selon le type de données souhaité (par exemple, il ne reconnaîtra pas le format de date). Ensuite, vous devrez utiliser une fonction de conversion de type comme celles répertoriées ci-dessous.

## Fonctions de conversion de type disponibles dans Tableau

### DATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>DATE(expression)</code></td></tr><tr><td>Résultat</td><td>Date</td></tr><tr><td>Définition</td><td>Renvoie une date en fonction d’un nombre, d’une chaîne ou d’une expression de date.</td></tr><tr><td>Exemple</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre xml:space="preserve">DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>Remarques</td><td><p>Contrairement à <a href="https://help.tableau.com/v0.0/pro/desktop/fr-fr/functions_functions_date.htm#dateparse" target="_blank">DATEPARSE</a>, il n’est pas nécessaire de fournir un modèle car DATE reconnaît automatiquement de nombreux formats de date standard. Si DATE ne reconnaît pas l’entrée, essayez d’utiliser DATEPARSE et de spécifier le format.</p><p><a href="https://help.tableau.com/v0.0/pro/desktop/fr-fr/functions_functions_date.htm#makedate" target="_blank">MAKEDATE</a> est une autre fonction similaire, mais nécessite la saisie de valeurs numériques pour l’année, le mois et le jour.</p></td></tr></tbody></table>

### DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>DATETIME(expression)</code></td></tr><tr><td>Résultat</td><td>Datetime</td></tr><tr><td>Définition</td><td>Renvoie une date et une heure en fonction d’un nombre, d’une chaîne ou d’une expression de date.</td></tr><tr><td>Exemple</td><td><pre>DATETIME("April 15, 2005 07:59:00") = April 15, 2005 07:59:00</pre></td></tr></tbody></table>

### FLOAT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>FLOAT(expression)</code></td></tr><tr><td>Résultat</td><td>Nombre à virgule flottante (décimale)</td></tr><tr><td>Définition</td><td>Convertit l’argument en nombre à virgule flottante.</td></tr><tr><td>Exemple</td><td><pre xml:space="preserve">FLOAT(3) = 3.000</pre></td></tr><tr><td>Remarques</td><td>Voir aussi INT qui renvoie un entier.</td></tr></tbody></table>

### INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>INT(expression)</code></td></tr><tr><td>Résultat</td><td>Entier</td></tr><tr><td>Définition</td><td>Convertit l’argument en nombre entier. Dans le cas des expressions, cette fonction tronque le résultat au nombre entier le plus proche de zéro.</td></tr><tr><td>Exemple</td><td><pre xml:space="preserve">INT(8/3) = 2</pre><pre xml:space="preserve">INT(-9.7) = -9</pre></td></tr><tr><td>Remarques</td><td><p>Lorsqu’une chaîne est convertie en nombre entier, celui-ci est d’abord converti en nombre à virgule flottante avant d’être arrondi.</p><p>Voir aussi FLOAT qui renvoie une décimale.<br>Voir également <a href="https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_number.htm#round" target="_blank">ROUND</a>, <a href="https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_number.htm#ceiling" target="_blank">CEILING</a> et <a href="https://help.tableau.com/current/pro/desktop/fr-fr/functions_functions_number.htm#floor" target="_blank">FLOOR</a></p></td></tr></tbody></table>

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>Résultat</td><td>Date</td></tr><tr><td>Définition</td><td>Renvoie une valeur de date créée à partir des valeurs numériques d’année, de mois et de jour spécifiées.</td></tr><tr><td>Exemple</td><td><pre>MAKEDATE(1986,3,25) = #1986-03-25#</pre><p>Notez que les valeurs saisies incorrectement seront ajustées dans une date, par exemple MAKEDATE(2020,4,31) = May 1, 2020 plutôt que de renvoyer une erreur indiquant qu’il n’y a pas de 31e jour d’avril.</p></td></tr><tr><td>Remarques</td><td><p>Disponible pour les extraits de données Tableau. Vérifiez la disponibilité dans d’autres sources de données.</p><p>MAKEDATE nécessite des entrées numériques pour les parties d’une date. Si vos données sont une chaîne qui devrait être une date, essayez la fonction DATE. DATE reconnaît automatiquement de nombreux formats de date standard. Si DATE ne reconnaît pas l’entrée, essayez d’utiliser DATEPARSE.</p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>Résultat</td><td>Datetime</td></tr><tr><td>Définition</td><td>Renvoie des données date/heure composées d’une date et d’une heure. La date peut être une information de type date, date/heure ou chaîne. L’heure doit être une information de type date/heure.</td></tr><tr><td>Exemple</td><td><p></p><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><p></p><p></p><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre><p></p></td></tr><tr><td>Remarques</td><td><p>Cette fonction est disponible uniquement pour les connexions compatibles MySQL (pour Tableau,ce sont MySQL et Amazon Aurora).</p><p>MAKETIME est une fonction similaire disponible les extraits de données Tableau et certaines autres sources de données.</p></td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>MAKELINE(&lt;Spatial Point1&gt;,&lt;Spatial Point2&gt;)</code></td></tr><tr><td>Résultat</td><td>Objet spatial géométrique (ligne)</td></tr><tr><td>Définition</td><td>Génère un repère de ligne entre deux points.</td></tr><tr><td>Exemple</td><td><pre>MAKELINE(OriginPoint, DestinationPoint)</pre><pre>MAKELINE( MAKEPOINT(OriginLat],[OriginLong]) , MAKEPOINT([DestinationLat],[DestinationLong] )</pre></td></tr><tr><td>Remarques</td><td>Utile pour créer des cartes origine-destination ou, avec MAKEPOINT, transformer la latitude et la longitude en objets spatiaux.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>MAKEPOINT(&lt;latitude&gt;, &lt;longitude&gt;)</code></td></tr><tr><td>Résultat</td><td>Objet spatial géométrique (point)</td></tr><tr><td>Définition</td><td>Convertit les données des colonnes de latitude et de longitude en objets spatiaux.</td></tr><tr><td>Exemple</td><td><pre>MAKEPOINT([AirportLatitude],[AirportLongitude])</pre></td></tr><tr><td>Remarques</td><td><p>Vous pouvez utiliser MAKEPOINT pour activer spatialement une source de données afin qu’elle puisse être liée à un fichier de données spatiales en utilisant une jointure spatiale. Pour plus d’informations, consultez <a href="https://help.tableau.com/current/public/desktop/fr-fr/maps_spatial_join.htm" class="xref">Lier des fichiers de données spatiales dans Tableau</a>.</p><p>Pour utiliser MAKEPOINT, vos données doivent contenir des coordonnées de latitude et de longitude.</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>Résultat</td><td>Date et heure. Voir les Remarques.</td></tr><tr><td>Définition</td><td>Renvoie une valeur de date créée à partir de l’heure, des minutes et des secondes spécifiées.</td></tr><tr><td>Exemple</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>Remarques</td><td><p>Étant donné que Tableau ne prend pas en charge un type de données d’heure, uniquement une date et une heure, la sortie est une date et une heure. La partie date du champ sera 1/1/1899.</p><p>Fonction similaire à MAKEDATETIME, qui n’est disponible que pour les connexions compatibles MYSQL.</p></td></tr></tbody></table>

### STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxe</td><td><code>STR(expression)</code></td></tr><tr><td>Résultat</td><td>Chaîne</td></tr><tr><td>Définition</td><td>Convertit l’argument en chaîne.</td></tr><tr><td>Exemple</td><td><pre xml:space="preserve">STR([ID])</pre></td></tr></tbody></table>  

## Expressions de conversion booléennes

Une valeur booléenne peut être convertie en un nombre entier, un nombre à virgule flottante ou une chaîne, mais pas en une date.

- `True` correspond à 1, 1.0 ou « 1 »
- `False` correspond à 0, 0.0 ou « 0 »
- `Unknown` correspond à une valeur `Null`.

## Créer un calcul de conversion de type

Suivez les étapes ci-dessous pour savoir comment créer un calcul de conversion de type.

1. Dans Tableau Desktop, connectez-vous à la source de données **Exemple - Hypermarché** enregistrée qui est fournie avec Tableau.
2. Accédez à une feuille de calcul.
3. Sélectionnez Analyse > Créer un champ calculé.
4. Dans l’éditeur de calcul qui s’ouvre, convertissez le champ « Postal Code » d’un nombre en une chaîne :

- Nommez le champ calculé Chaîne Postal Code.
- Entrez la formule suivante :
    
    `STR([Postal Code])`
- Lorsque vous avez terminé, cliquez sur **OK**.

Le nouveau champ calculé apparaît sous Dimensions dans le volet **Données**. Comme vos autres champs, vous pouvez l’utiliser dans une ou plusieurs visualisations.

Suite à la conversion de ce champ d’un nombre en une chaîne, Tableau le traite comme une chaîne et non comme un nombre (c’est-à-dire que Tableau ne l’agrège pas).

## Consultez également

[Types de données](https://help.tableau.com/current/public/desktop/fr-fr/datafields_typesandroles_datatypes.htm)

[Convertir un champ en un champ de date](https://help.tableau.com/current/public/desktop/fr-fr/data_dateparse.htm)

[Écriture de calculs dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/functions_operators.htm)

[Fonctions dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/functions.htm)

[Fonctions de Tableau (par ordre alphabétique)](https://help.tableau.com/current/public/desktop/fr-fr/functions_all_alphabetical.htm)

[Fonctions de Tableau (par catégorie)](https://help.tableau.com/current/public/desktop/fr-fr/functions_all_categories.htm)