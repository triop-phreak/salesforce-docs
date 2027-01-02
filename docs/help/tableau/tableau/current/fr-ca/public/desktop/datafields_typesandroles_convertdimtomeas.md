---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1122d0651d85b177eafe3a4230bbf5ceb20fd2ef26958817c62c9c8236a880ef
title: Convertir une mesure en dimension
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/datafields_typesandroles_convertdimtomeas.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles_convertdimtomeas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9880fa3e9556ac894a2c3c1b583ec54a607953a0ac8edc355ef3a126a23f6dd0
description: Convert a measure to a dimension in the view or across the workbook in the Data pane.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Convertir une mesure en dimension

Vous pouvez convertir un champ d’une mesure en une dimension dans la vue actuelle. Ou, si vous souhaitez que la modification affecte toutes les utilisations futures du champ dans le classeur, vous pouvez convertir un champ dans le volet Données d’une mesure en une dimension. Pour plus d’informations sur les dimensions et les mesures, consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles.htm).

Vous pouvez [Convertir des champs entre discret et continu](https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles_convertdisctocont.htm).

## Convertir une mesure dans la vue en une dimension discrète

Vous pouvez faire glisser un champ de mesure depuis le volet Données mais l’utiliser ensuite comme dimension dans la vue. Par exemple, supposez que vous souhaitiez connaître les totaux des ventes agrégés pour chaque taux de remise possible. La vue recherchée se présente comme suit :

![Un graphique à barres qui affiche les ventes par remise.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/fieldTypes3.png)

Le champ Discount contient des données numériques, donc lorsque vous vous connectez à la source de données, Tableau les affecte à la zone Mesures dans le volet Données. Dans la source de données Exemple - Hypermarché qui est incluse avec Tableau Desktop, les valeurs pour Discount vont de 0% à 80%.

Voici comment créer la vue affichée ci-dessus :

1. Faites glisser Sales sur Lignes et Discount sur Colonnes. Tableau affiche un nuage de points, qui est le type de graphique par défaut lorsque vous déposez une mesure sur Lignes et une autre sur Colonnes.
    
    ![Un nuage de points montrant un seul point de données avec des niveaux élevés de ventes et de remises.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/fieldTypes1.png)
    
    Tableau agrège Discount en tant que AVG, et Sales en tant que SUM. Les champs sont tous deux continus, si bien que, le long du côté inférieur et gauche de la vue, Tableau affiche des axes (et non des en-têtes de colonnes ou de lignes).
2. Pour traiter Discount comme une dimension, cliquez sur la flèche déroulante dans le champ (sur l’étagère Colonnes) et sélectionnez Dimension dans le menu contextuel. Tableau n’agrège plus les valeurs pour Discount, si bien que ce que vous voyez est désormais une ligne. Par contre les valeurs de Discount sont toujours continues, si bien que Tableau continue d’afficher les axes continus pour les deux champs :
    
    ![Un graphique en courbes montrant la relation inverse entre la remise et les ventes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/fieldTypes2.png)
3. Pour terminer le processus, cliquez à nouveau sur la flèche déroulante sur Discount et choisissez Discret dans le menu contextuel. La transformation de Discount est maintenant terminée. Vous voyez maintenant le graphique à barres comme image initiale au début de cette rubrique. Dans la partie inférieure, vous voyez maintenant les en-têtes de colonnes (0%, 10%, 20%, etc.) au lieu d’un axe.
    
    Examinons comment nous sommes arrivés à ce pointؘ :
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Action</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Résultat</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Convertir <span class="uicontrol">Discount</span> d’une mesure en une dimension...</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Les valeurs des ventes ne sont plus agrégées en fonction du taux de remise, ce qui entraîne un graphique en courbes au lieu d’un nuage de points.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Convertir <span class="uicontrol">Discount</span> de continu à discret...</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau affiche les en-têtes au bas de la vue, au lieu d’un axe continu.</td></tr></tbody></table>
    
    Il ne reste plus qu’à faire glisser Sales sur Étiquette, puis à formater les étiquettes pour les rendre plus lisibles.

Le graphique qui en résulte est assez utile parce que la source de données ne comporte que 12 valeurs uniques pour Discount. S’il y avait eu une valeur unique dans chaque ligne, ce qui n’aurait pas été inhabituel pour un champ numérique, le nombre de barres individuelles dans la vue résultante aurait été égale au nombre de lignes dans la source de données, ce qui n’aurait probablement pas généré une visualisation utile.

## Conversion d’une mesure dans le volet Données en une dimension

Lorsque vous vous connectez pour la première fois à une source de données, Tableau affecte la plupart des champs contenant des informations quantitatives, numériques (par exemple, les champs où les valeurs sont des nombres) comme champs de mesures dans le volet Données. L’exception concerne les champs où le nom suggère le type de données, par exemple Année ou Mois (que Tableau identifierait comme des dimensions de date) ou des champs contenant des mots tels que "ID" ou "Clé", que Tableau catégoriserait comme des dimensions, même s’ils sont numériques.

Vous pouvez toutefois décider que certains des champs que Tableau a catégorisés comme étant des mesures devraient en fait être des dimensions. Les codes postaux sont un exemple typique. Ils sont souvent constitués entièrement de nombres, mais les informations sont de type catégorie, et non pas continu. Vous n’allez pas agréger des codes postaux en les additionnant ou en calculant leur moyenne. De même, un champ contenant des âges d’individus peut être défini comme une mesure par défaut dans Tableau car il contient des données numériques. Dans certains cas, vous pouvez souhaiter additionner des âges ou calculer leur moyenne, mais vous pouvez également souhaiter examiner chaque âge individuel comme une classe ou une catégorie, dans quel cas vous demandez à Tableau de créer des en-têtes pour ce champ plutôt qu’un axe. Si vous souhaitez utiliser l’âge dans votre vue, vous pouvez convertir le champ en une dimension.

Pour convertir une mesure en une dimension dans le volet Données, effectuez l’une des opérations suivantes.

- Cliquez et faites glisser le champ depuis une zone de mesures du volet Données et déposez-le dans un champ de Dimensions (au-dessus de la ligne).
    
    ![Faites glisser un champ de mesure sur la section Dimensions pour le transformer en dimension.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_model_datapane_intro.gif)
- Cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur une mesure dans le volet Données et sélectionnez Convertir en Dimension.

Si vous placez le champ converti depuis une mesure en une dimension sur une étagère, il produit désormais des en-têtes au lieu d’un axe.

![Un champ converti en dimension à partir d’une mesure s’affiche désormais comme un en-tête au lieu d’un axe.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/schema_convert7.png)

## Utiliser la boîte de dialogue Déposer un champ

En guise de raccourci dans certains cas d’utilisation, vous pouvez cliquer avec le bouton droit de la souris et faire glisser (Option+Glisser sur un Mac) un champ du volet Données vers la vue. Cette action ouvre la boîte de dialogue Déposer un champ avec différentes formes du champ. Les options disponibles dépendent du type de données du champ déplacé. L’objectif principal de cette boîte de dialogue est de choisir l’agrégation, mais elle propose des options permettant de passer d’une dimension à une mesure ou de choisir entre continu et discret.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dropfield_string.png "La boîte de dialogue Déposer un champ pour une dimension de chaîne")

Sélectionnez l’option que vous souhaitez utiliser et cliquez sur OK pour terminer l’action de déplacement.