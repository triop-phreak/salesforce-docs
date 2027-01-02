---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3c4b8d23954c16e4482e34578ea95b350de563c3ce6d4903121d3d3b96fa400
title: Créer des classes à partir d’une mesure continue
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/calculations_bins.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/calculations_bins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3f80e13a3c24bbc1754ab893aaf08b5e6c3cd6013156df25560f68fd806f807
description: Create bins from a continuous measure to group values.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer des classes à partir d’une mesure continue

Il est parfois utile de convertir une mesure continue (ou une dimension numérique) en classes.

Tout champ discret dans Tableau peut être considéré comme un ensemble de classes. Par exemple, supposons que vous créez une vue avec Profit dans les Lignes et État dans les Colonnes. Vous pouvez considérer le champ État comme un ensemble de classes. Chaque valeur de profit est organisée dans une classe correspondant à l’État dans lequel la valeur a été enregistrée. Mais si vous souhaitez voir les valeurs Profit affectées à des classes sans référence à une dimension, vous pouvez créer une classe numérique, où chaque classe individuelle correspond à une plage de valeurs.

**Remarque :** Vous pouvez classer des données uniquement pour les sources de données relationnelles, et les champs compartimentés ne peuvent pas être utilisés dans les calculs. Il est toutefois possible de créer un champ calculé répliquant une classe d’une taille spécifique. Par exemple : `(FLOOR([Sales]/1000)*1000)` créera des classes d’une taille de 1000 qui peuvent être utilisées avec des sources de données multidimensionnelles et des champs calculés.

Lorsque vous créez des classes à partir d’une mesure, vous créez une nouvelle dimension. En effet, vous créez un champ doté d’un ensemble limité et discret de valeurs possibles à partir d’un champ doté d’une plage continue et illimitée de valeurs. Toutefois, lorsqu’une dimension est créée, vous pouvez la convertir en une dimension continue. Cette fonction peut être utile, par exemple si vous souhaitez créer un histogramme. Consultez [Créer un histogramme depuis une dimension classée](#CreateHisto).

**Créer une dimension classée :**

1. Dans le volet Données, cliquez avec le bouton droit (Contrôle-clic sur Mac) sur une mesure et sélectionnez Créer \> Classes.
    
    ![Un menu déroulant avec des options pour créer un nouveau champ calculé, un groupe ou une classe avec une classe sélectionnée.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calc_bins5.png)
2. Dans la boîte de dialogue Créer des classes, acceptez le nouveau nom de champ proposé ou spécifiez un autre nom pour le nouveau champ.
    
    ![Graphique représentant la boîte de dialogue Créer des classes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calc_bins3.png)
    
    Sur le Web, la boîte de dialogue s’appelle Modifier les classes et se présente légèrement différemment, mais les options sont identiques.
3. Entrez une valeur dans le champ Taille des classes ou demandez à Tableau de calculer une valeur.
    - Si Tableau peut effectuer suffisamment rapidement le calcul d’optimisation, la valeur affichée initialement dans Taille des classes correspond à la taille de classe optimale estimée par Tableau.
    - Si Tableau ne peut pas effectuer rapidement le calcul d’optimisation, le champ Taille des classes prend par défaut la valeur 10. Dans ce cas, vous pouvez cliquer sur Suggérer une taille da classe afin que Tableau effectue le calcul d’optimisation. La formule utilisée par Tableau pour calculer une taille de classe optimale est `Number of Bins = 3 + log2(n) * log(n)`.
        
        Dans la formule, _n_ est le nombre de lignes distinctes dans le tableau. La taille de chaque classe est déterminée en divisant la différence entre les valeurs les plus faibles et les plus élevées par le nombre de classes.

Les quatre champs en lecture seule de la partie inférieure de la boîte de dialogue Créer des classes indiquent les données utilisées par Tableau pour suggérer une taille de classe. Vous pouvez également prendre en compte ces valeurs si vous voulez définir manuellement une taille de classe. Les valeurs sont les suivantes :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Min</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valeur minimale du champ.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Max</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valeur maximale du champ.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Diff</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Différence entre les valeurs minimale et maximale du champ.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CntD</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Nombre de valeurs distinctes (lignes) dans les données.</td></tr></tbody></table>

Une fois que vous avez cliqué sur OK pour ignorer la boîte de dialogue Créer des classes, un nouveau champ compartimenté s’affiche dans la zone Dimensions du volet Données.

Lorsque vous ajoutez une dimension classée à la vue, chaque classe fait office de conteneur de taille égale qui récapitule les données d’une plage spécifique de valeurs. Les en-têtes de colonne ou de ligne sont créés : chaque étiquette de classe désigne la limite inférieure de la plage de nombres affectée à la classe. Notez que la limite inférieure est inclusive.

## Créer un histogramme depuis une dimension classée

Si vous créez une dimension classée, vous pouvez l’utiliser comme point de départ pour la création d’un histogramme. En vous servant de la dimension Sales (bin) créée en suivant les instructions ci-dessus, procédez comme suit pour créer un histogramme.

**Remarque** : vous pouvez utiliser Montre-moi pour créer un histogramme plus rapidement. Pour plus d’informations sur la création d’un histogramme à l’aide de Montre-moi, consultez [Créer un histogramme](https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_histogram.htm) dans la section Exercices d’entraînement.

1. Cliquez sur la dimension Sales (bin) dans le volet Données et choisissez Convertir en continu.
2. Faites glisser la dimension Sales (bin) depuis le volet Données vers l’étagère Colonnes.
3. Faites glisser le champ Sales d’origine depuis le volet Données et déposez-le sur l’étagère Lignes.
4. Cliquez sur SUM(Sales) dans Lignes et changez l’agrégation de Sum en Count.

Le résultat est un histogramme :

![Un graphique qui affiche la corrélation entre les ventes et le nombre de ventes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calc_bins7.png)