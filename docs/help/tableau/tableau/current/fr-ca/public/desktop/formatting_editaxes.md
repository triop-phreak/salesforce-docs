---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a02095f466b256e5f5f0610ff6f6e533a67716206a180c4b198eaa60d79c294f
title: Modifier les axes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/formatting_editaxes.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/formatting_editaxes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10fa7029ca47ff6aee18749b69b4dca72563524b4c9f5a4230e4e90e184d000a
description: Edit axis range, scale, and appearance for continuous fields in a view.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Modifier les axes

Lorsque vous ajoutez une mesure continue (un champ avec un arrière-plan vert) à l’étagère Colonnes ou Lignes, vous ajoutez un axe à la vue. Un axe affiche les points de données se trouvant dans une plage de valeurs. Pour chaque axe, vous pouvez définir la plage, l’échelle, les propriétés de graduation, etc.

Double-cliquez sur un axe pour ouvrir la boîte de dialogue **Modifier un axe** et modifiez la configuration et la mise en forme de l’axe. Si vous ne pouvez pas modifier l’axe, consultez [Pourquoi ne puis-je pas modifier mon axe?](#Why)

![Mise en forme des axes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_editaxes_img_102.png)

_Dans cet exemple, le champ Profit (une mesure continue) dans l’étagère Colonnes crée un axe vertical et le champ Order Date (une dimension de date continue) dans l’étagère Colonnes crée un axe horizontal._

**Remarque :** pour plus d’informations sur la mise en forme des en-têtes et des étiquettes de champs, consultez [Mettre en forme au niveau de la feuille de calcul](https://help.tableau.com/current/public/desktop/fr-ca/formatting_worksheet.htm) et [Mettre en forme les champs et les étiquettes de champ](https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific_fields.htm). Pour en savoir plus sur les champs continus et discrets, consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles.htm).

## Modifier une plage des axes

Pour modifier une plage des axes, double-cliquez sur l’axe que vous souhaitez modifier.

![Un graphique en courbes montre le profit au fil du temps, avec un menu contextuel mettant en surbrillance l’option Modifier l’axe.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/axes5.png)

**Remarque :** dans Tableau Desktop, vous pouvez également faire un clic droit (Ctrl+clic sur un Mac) sur l’axe, puis sélectionner Modifier l’axe. En mode de création Web, vous pouvez cliquer sur un bouton fléché sur un axe, puis sélectionner Modifier l’axe.

Lorsque vous sélectionnez un axe, les repères associés à l’axe ne sont pas sélectionnés, si bien que vous pouvez modifier et formater l’axe sans modifier les repères.

**Pour sélectionner les repères associés à l’axe**, faites un clic droit sur l’axe, puis sélectionnez **Sélectionner des repères**. Vous pouvez également sélectionner chaque repère individuellement. Pour plus d’informations, consultez [Sélectionner des repères](https://help.tableau.com/current/public/desktop/fr-ca/inspectdata_pan_zoom.htm#Select).

## Pourquoi ne puis-je pas modifier mon axe?

Si vous ne pouvez pas modifier un axe, il s’agit très probablement d’un en-tête plutôt que d’un axe.

- Les champs continus (arrière-plan vert) dans les étagères Lignes et Colonnes créent des axes dans la vue. Lorsque vous faites un clic droit, le menu suivant apparaît :
    
    ![Un graphique en courbes affiche les tendances des ventes au fil du temps pour trois segments clés : grand public, entreprise et télétravail. Un menu contextuel affiche des options permettant d’afficher ou de masquer l’en-tête.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/axes_headers_continuous.png)
- Les champs discrets (arrière-plan bleu) dans les étagères Lignes et Colonnes créent des en-têtes, et non des axes. Lorsque vous faites un clic droit sur un en-tête, vous voyez apparaître ce menu :
    
    ![Un graphique en courbes affiche les tendances des ventes au fil du temps pour trois segments clés : grand public, entreprise et télétravail. Un menu contextuel affiche des options permettant d’afficher ou de masquer l’en-tête.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/axes_headers_discrete.png)

Vous pouvez modifier la mise en forme des en-têtes en faisant un clic droit sur un en-tête, puis en sélectionnant Format.

Pour plus d’informations sur la mise en forme des en-têtes et des étiquettes de champs, consultez [Mettre en forme au niveau de la feuille de calcul](https://help.tableau.com/current/public/desktop/fr-ca/formatting_worksheet.htm) et [Mettre en forme les champs et les étiquettes de champ](https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific_fields.htm). Pour en savoir plus sur les champs continus et discrets, consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles.htm).

## Masquer et afficher à nouveau les axes et les en-têtes

Si vous avez masqué un axe ou un en-tête dans la vue, vous pouvez l’afficher à nouveau depuis son champ associé dans la vue.

Pour masquer un axe

Cliquez avec le bouton droit (Ctrl+clic sur Mac) sur l’axe de la vue, puis désélectionnez la coche à côté de l’option Afficher l’en-tête.

**Pour afficher un axe précédemment masqué**

Faites un clic droit (Ctrl+clic sur un Mac) sur le champ continu dans la vue associée à l’axe que vous souhaitez afficher, cliquez sur son menu déroulant, puis cliquez sur Afficher l’en-tête.

![Masquer et afficher un en-tête.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/hide_reshow_axis.gif)

Pour des détails associés, consultez [Axes](https://help.tableau.com/current/public/desktop/fr-ca/view_parts.htm#Axes) dans [Parties de la vue](https://help.tableau.com/current/public/desktop/fr-ca/view_parts.htm).

**Pour masquer un en-tête**

Cliquez avec le bouton droit (Ctrl+clic sur Mac) sur un en-tête dans la vue, puis désélectionnez la coche à côté de l’option Afficher l’en-tête.

**Pour afficher un en-tête précédemment masqué**

Faites un clic droit (Ctrl+clic sur un Mac) sur le champ Discret dans la vue associée aux en-têtes que vous souhaitez afficher, cliquez sur le menu déroulant, puis cliquez sur Afficher l’en-tête.

![Masquer et afficher un en-tête.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/hide_reshow_header.gif)

Pour des détails associés, consultez [En-têtes](https://help.tableau.com/current/public/desktop/fr-ca/view_parts.htm#Headers) dans [Parties de la vue](https://help.tableau.com/current/public/desktop/fr-ca/view_parts.htm).

Pour en savoir plus sur les champs continus et discrets, consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/public/desktop/fr-ca/datafields_typesandroles.htm).

## Modifier une plage des axes

Vous pouvez limiter la plage des axes afin de centrer la vue sur certains points de données.

Par exemple, imaginons une vue présentant les ventes sur quatre ans. L’axe automatique peut afficher une plage allant de 0 à 750 000 $. Si les ventes ne descendent jamais en-dessous de 470 000 $, vous pouvez ajuster la plage des axes pour qu’elle commence à 470 000 $ afin de centrer la vue sur l’emplacement réel des points de données.

**Pour modifier une plage des axes :**

1. Double-cliquez sur l’axe que vous souhaitez modifier. Vous pouvez également faire un clic droit (Ctrl+clic sur un Mac) sur l’axe, puis sélectionner Modifier l’axe.
2. Dans la boîte de dialogue Modifier l’axe, sélectionnez l’une des options suivantes :
    
    - Automatique. Base automatiquement la plage des axes sur les données utilisées dans la vue.
    - Plage des axes uniforme pour toutes les lignes ou colonnes. - Définit la plage des axes uniformément sur la même plage de données pour tous les volets de la vue.
    - Plages des axes indépendantes pour chaque ligne ou colonne. Rend la plage des axes indépendante. La plage des axes varie pour chaque volet de la vue, selon la plage des données dans chaque volet.
    - Fixe. Indique de démarrer et/ou d’arrêter l’axe à une valeur spécifique. Vous pouvez fixer les deux extrémités de l’axe ou une seule. Si vous fixez les deux extrémités de l’axe, la plage des axes est déterminée par les valeurs que vous spécifiez. Si vous fixez une seule extrémité de l’axe, vous devez définir l’autre extrémité de l’axe comme automatique, uniforme ou indépendant.
3. Vous pouvez également choisir d’afficher ou non le zéro. Lorsque la case Inclure le zéro est décochée, la plage des axes s’ajuste de façon à n’afficher que la plage de valeurs des données.
4. Cliquez sur OK.
    
    ![Boîte de dialogue Modifier l’axe avec des options de plage.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_editaxes_img_201.png)

## Changer l’échelle de l’axe sur Inverse ou Logarithmique

Les options d’échelle d’axe incluent Inverse et Logarithmique.

Lorsque vous sélectionnez Logarithmique, vous pouvez spécifier Positif ou Symétrique. L’option Symétrique affiche les données contenant des valeurs positives, 0 ou négatives sur un axe d’échelle logarithmique et sert tout particulièrement à visualiser des valeurs négatives élevées sur une échelle logarithmique, ainsi que des valeurs positives élevées, ou les deux. Pour des détails à ce sujet, consultez [À propos de la transformation des axes logarithmiques symétriques](#Transform).

**Pour modifier l’échelle d’un axe :**

1. Double-cliquez sur l’axe que vous souhaitez modifier. Vous pouvez également faire un clic droit (Ctrl+clic sur un Mac) sur l’axe, puis sélectionner Modifier l’axe.
2. Dans la boîte de dialogue Modifier l’axe dans l’onglet Général, sélectionnez Inverse ou Logarithmique pour l’échelle d’axe.
    
    L’option de choix entre Symétrique ou Positif est uniquement disponible lorsque la plage des axes s’étend hors de l’intervalle fermé \[-10, 10\].
    
    **Logarithmique :** Sélectionnez Positif ou Symétrique pour l’échelle logarithmique. L’option Symétrique affiche les données contenant des valeurs positives, 0 et négatives sur l’axe d’échelle logarithmique. Par défaut, les graduations vont de dix en dix, mais vous pouvez spécifier une base supérieure à 1.
    
    ![Un nuage de points illustrant la corrélation entre les ventes et les bénéfices, accompagné de la boîte de dialogue Modifier l’axe dans laquelle les options d’échelle sont en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/editaxis_symlog.png)
3. Cliquez sur l’onglet Graduations et sélectionnez l’une des options suivantes :
    
    - Automatique - les graduations principales vont de 10 en 10.
    - Fixe - les graduations principales correspondent à un intervalle spécifié. Saisissez un nombre dans la zone de texte Puissance de.
    - Aucune - les graduations principales ne sont pas affichées.
4. Lorsque vous avez terminé, cliquez sur OK.

Vous pouvez également inverser l’axe en sélectionnant Inverse dans l’onglet Général de la zone Échelle de la boîte de dialogue Modifier l’axe.

### À propos de la transformation des axes logarithmiques symétriques

L’axe logarithmique symétrique s’applique à un zone hyperbolique sans transformation de l’axe :

`asinh(x) = ln(x + √(x^2 +1))`

Pour les valeurs élevées (|x| >> 1),

`asinh(x)~ln(x), x > 0`

`asinh(x)~-ln(x), x < 0`

Étant donné que _asinh_ est défini pour toutes les valeurs réelles (nombre négatifs en particulier), cette transformation vous permet de visualiser des valeurs négatives élevées sur une échelle logarithmique, ainsi que des valeurs positives élevées, ou les deux.

Toutefois, si un axe logarithmique peut être utilisé pour visualiser l’échelle de valeurs très petites, un axe logarithmique symétrique ne permet pas de visualiser l’échelle de valeurs très petites.

Pour les petites valeurs (|x| < 1),

`asinh(x) ≈ x`

L’utilisation d’un axe d’échelle logarithmique pour les petites valeurs a un effet similaire à celui d’une échelle linéaire (à savoir un axe quantitatif normal).

## Modifier l’apparence d’un axe

Chaque axe possède un titre généré automatiquement en fonction des champs de la vue. Vous pouvez définir un titre d’axe personnalisé et ajouter un sous-titre à l’aide de la boîte de dialogue Modifier l’axe. Vous pouvez également définir l’échelle de l’axe en choisissant, par exemple, si vous souhaitez utiliser une échelle logarithmique ou inverser l’axe.

**Pour modifier l’apparence d’un axe :**

1. Cliquez avec le bouton droit de la souris (ou Contrôle-clic sur Mac) sur l’axe à modifier, puis sélectionnez Modifier l’axe.
2. Dans la boîte de dialogue Modifier l’axe, saisissez un nouveau titre dans la zone de texte Titre.
    
    ![Boîte de dialogue Modifier l’axe avec les paramètres de modification des titres de l’axe mis en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/axis_appearance1.png)
3. Pour ajouter un sous-titre personnalisé, désélectionnez la case à cocher Automatique.
4. Pour modifier l’échelle de l’axe, sélectionnez l’une des options suivantes :
    
    - Inversé - Cette option permet d’inverser l’ordre des valeurs sur l’axe.
    - Logarithmique - Cette option permet d’utiliser une échelle logarithmique sur l’axe.
        
        ![Boîte de dialogue Modifier l’axe avec les paramètres de modification de l’échelle de l’axe (inverse et logarithmique) mis en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/axis_appearance3.png)
5. Cliquez sur OK.

## Mettre en forme les graduations

Vous pouvez afficher la fréquence à laquelles les coches sont affichées le long de l’axe. Tableau vous permet de modifier à la fois les graduations principales et secondaires. Les graduations principales sont accompagnées d’étiquettes d’unité alors que les graduations secondaires représentent des incréments entre les repères principaux. Vous pouvez choisir d’utiliser des graduations automatiques ou fixes, ou de ne pas en utiliser.

**Pour mettre en forme les graduations :**

1. Cliquez avec le bouton droit de la souris (ou Contrôle-clic sur Mac) sur l’axe à modifier, puis sélectionnez Modifier l’axe.
2. Dans la boîte de dialogue Modifier l’axe, sélectionnez l’onglet Graduations.
3. Pour les graduations principales et secondaires, sélectionnez l’une des options suivantes :
    
    - Automatique - Cette option permet d’afficher automatiquement les graduations en fonction des données de la vue.
    - Fixe - Cette option permet de définir la fréquence d’affichage des graduations et la valeur de départ.
    - Aucune - Cette option permet de masquer complètement les graduations.
4. Cliquez sur OK.
    
    ![Boîte de dialogue Modifier l’axe avec des options de plage.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/formatting_editaxes_img_301.png)

## Exemples : Utiliser différentes plages des axes (uniforme, indépendante, fixe)

Dans cet exemple, vous allez construire trois vues en utilisant les mêmes données. Chaque vue utilisera toutefois un format de plage des axes différent. Ces vues utilisent la source de données **Sample-Superstore** pour afficher le total agrégé des ventes pour trois catégories de produits sur quatre ans.

[Créer une vue avec une plage des axes uniforme](#UniformAxis)

[Créer une vue avec une plage des axes indépendante](#IndiependentAxis)

[Créer une vue avec une plage des axes fixe](#FixedAxis)

### Créer une vue avec une plage des axes uniforme

Une plage des axes uniforme signifie que la même plage est appliquée à chaque ligne ou colonne de la vue. La plage est générée automatiquement en fonction des valeurs des données sous-jacentes.

1. Placez la dimension Order Date sur l’étagère Colonnes et la dimension **Category** sur l’étagère Lignes.
2. Placez la mesure Sales sur l’étagère Lignes.
    
    La mesure est automatiquement agrégée en tant que somme et un axe est ajouté à la vue. Par défaut, la vue utilise une plage des axes uniforme. Notez que la plage des axes est la même, de zéro à 250 000, pour chaque catégorie de produit.
    
    ![Graphique représentant une vue dont l’axe se trouve le long d’une plage uniforme.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_range1.png)

### Créer une vue avec une plage des axes indépendante

Lorsque vous utilisez une plage des axes indépendante, chaque ligne ou colonne a son propre axe en fonction des valeurs des données sous-jacentes.

1. Cliquez avec le bouton droit de la souris (ou Contrôle-clic sur Mac) sur l’axe SUM(Sales) dans la vue, puis sélectionnez Modifier l’axe.
    
    ![Menu contextuel des en-têtes avec l’option Afficher l’en-tête cochée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_range5.png)
2. Dans la boîte de dialogue Modifier l’axe, sélectionnez Plage des axes indépendante pour chaque ligne ou colonne.
    
    ![Modifiez les options de la plage des axes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_range6.png)
3. Cliquez sur le signe X pour fermer la boîte de dialogue comportant les paramètres actuels.
    
    Les plages des axes pour chaque catégorie de produit sont désormais indépendantes les unes des autres. Les catégories Technology et Office Supplies vont toujours de zéro à 250 000, mais la catégorie Furniture s’étend de zéro à un peu plus de 200 000.
    
    ![Graphique représentant une vue dont l’axe se trouve le long d’une plage indépendante.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_range2.png)

### Créer une vue avec une plage des axes fixe

Vous pouvez fixer une extrémité ou les deux extrémités d’un axe afin de personnaliser la quantité de données que vous pouvez voir dans la vue.

Le premier exemple montre comment fixer les deux extrémités de l’axe. Le second montre comment fixer une seule extrémité de l’axe, puis comment définir la plage des axes pour tous les volets de la vue.

**Pour fixer les deux extrémités de l’axe :**

1. Cliquez avec le bouton droit de la souris (ou Contrôle-clic sur Mac) sur l’axe SUM(Sales) dans la vue, puis sélectionnez Modifier l’axe.
2. Dans la boîte de dialogue Modifier l’axe, sélectionnez Fixe, puis définissez les valeurs Début et Fin en les saisissant dans les zones de texte correspondantes ou en faisant glisser les curseurs. Pour cet exemple, saisissez **0** pour le Début et **200 000** pour la Fin.
    
    ![Graphique représentant la boîte de dialogue du champ de format pour une mesure. L’onglet Plage des axes est sélectionné pour vous permettre de définir une plage des axes fixe (personnalisée).](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_range3.png)
3. Cliquez sur le signe X pour fermer la boîte de dialogue comportant les paramètres actuels.
    
    Les catégories affichent désormais jusqu’à 200 000 $ de ventes seulement. Les axes sont signalés par un symbole de punaise ![Icône de verrouillage des axes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/axes_lock.png) indiquant que vous avez limité la plage des axes et que certaines données peuvent ne pas être affichées.
    
    ![Graphique représentant une vue dont l’axe se trouve le long d’une plage des axes fixe (personnalisée).](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_range4.png)

**Pour fixer une extrémité de l’axe :**

1. Cliquez avec le bouton droit de la souris (ou Contrôle-clic sur Mac) sur l’axe SUM(Sales) dans la vue, puis sélectionnez Modifier l’axe.
2. Dans la boîte de dialogue Modifier l’axe, sélectionnez Fixe, cliquez sur le menu déroulant Fin fixe puis sélectionnez Indépendant.

![Modifiez les options de la plage des axes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_range7.png)

4. Cliquez sur le signe X pour fermer la boîte de dialogue comportant les paramètres actuels.
    
    Notez que les catégories affichent désormais des plages d’axes légèrement différentes. Par exemple, Office Supplies a une plage des axes allant de 0 à 250 000 dollars, tandis que Furniture a une plage de 0 à 200 000 dollars seulement.
    
    ![Un graphique en courbes qui affiche les ventes par catégorie au fil du temps.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_range8.png)
    
    Pour plus d’informations sur les différences entre plages des axes automatiques, uniformes et indépendantes, consultez [Modifier les axes](#AxisRange).