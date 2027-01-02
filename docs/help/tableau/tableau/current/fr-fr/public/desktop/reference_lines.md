---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75cae22d8f960d0f94573815fb66b912ed410e962ce7906e43d3d7876c414f2a
title: Lignes, bandes, distributions et boîtes de référence
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/reference_lines.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc52628bed541057176c2c0872d039bb2e0eaab0bc61d2fa715e6fbbdaddc224
description: Add reference lines, bands, distributions, and box plots to a continuous axis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Lignes, bandes, distributions et boîtes de référence

Vous pouvez ajouter une ligne, une bande, une distribution ou une boîte à moustaches de référence pour identifier une valeur, une région ou une plage spécifique sur un axe continu.Par exemple, si vous analysez les ventes mensuelles de plusieurs produits, incluez une ligne de référence pour les ventes moyennes à titre de comparaison.

Tableau prend en charge autant de lignes, de bandes, de distributions et de boîtes à moustaches de référence que nécessaire pour une vue.

## Types de lignes, bandes, distributions et boîtes de référence

Vous pouvez ajouter des lignes, des bandes, des distributions ou des boîtes à moustaches (dans Tableau Desktop, mais non sur le Web) de référence à n’importe quel axe continu dans la vue.

- **Lignes de référence** : ajoutez une ligne de référence au niveau d’une valeur constante ou calculée sur l’axe.Les valeurs calculées peuvent être basées sur un champ spécifique.Vous pouvez également inclure des intervalles de confiance avec une ligne de référence.
    
    ![Un graphique à barres qui affiche les ventes de trois segments différents avec une ligne de référence.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reflines1.png)
- **Bandes de référence** : les bandes de référence sont des zones de couleur situées derrière les repères de la vue entre deux valeurs constantes ou calculées de l’axe.
    
    ![Un graphique à barres qui affiche les ventes de trois segments différents avec une ligne de référence.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reflines2.png)
- **Distributions de référence** : une distribution de référence ajoute un dégradé de couleur pour indiquer la distribution des valeurs le long de l’axe.La distribution peut être définie par des pourcentages, des centiles, des quantiles (comme dans cette illustration) ou un écart-type.
    
    ![Un graphique à barres qui affiche les ventes de trois segments différents avec une ligne de référence.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reflines3.png)
    
    Les distributions de référence peuvent être utilisées pour créer des graphiques à puces.Reportez-vous à la section [Ajouter un graphique à puces](#Add_Bullet_Graphs) plus loin dans cet article pour plus de détails.
- Boîtes à moustaches : les boîtes à moustaches (également appelées diagrammes de Tukey) sont une représentation graphique normalisée pour décrire la distribution de valeurs le long d’un axe.Les boîtes à moustaches affichent des quartiles (aussi appelés charnières) et des moustaches.Tableau propose différents styles de boîtes à moustaches, avec des options pour le positionnement des moustaches ainsi que d’autres éléments.
    
    ![Une boîte à moustaches comparant deux ensembles de données.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/refline_boxplot_modern.png)

## Ajouter une ligne de référence

Vous pouvez ajouter une ligne de référence à n’importe quel axe continu dans la vue.

**Pour ajouter une ligne de référence :**

1. Faites glisser Ligne de référence depuis le volet Analyse dans la vue.Tableau affiche les destinations possibles.Les choix disponibles varient selon le type de l’objet et la vue active.
    
    Dans un cas simple, la zone de dépôt propose trois options :
    
    ![Faire glisser et déposer une bande de référence.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reference_bands_simple_drop_web.png)
    
    Cette vue provient d’une session de modification sur le Web.Dans Tableau Desktop, le processus est identique, mais l’interface utilisateur est légèrement différente.Les termes Table, Volet et Cellule définissent la portée de l’objet :
    
    ![Trois graphiques à barres comparant les ventes de trois régions en 2009 et 2010, avec les ventes moyennes pour l’ensemble de la table, par volet et par cellule.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reflines_scope1.png)
    
    Dans une vue plus complexe, par exemple une vue contenant des axes doubles, Tableau affiche une zone de dépôt cible étendue :
    
    ![Ajouter une option de bande de référence avec le type Table, Volet et Cellule.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reference_lines_notsimple_drop_web.png)
    
    Si vous déposez l’élément dans l’une des trois zones de plus grande dimension dans l’en-tête, une ligne de référence séparée est ajoutée pour chaque champ continu dans la vue :
    
    ![Un graphique en courbes du profit et des ventes au fil du temps.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reference_lines_we2.png)
    
    Si vous déposez l’objet dans l’une des zones inférieures situées dans l’alignement d’un champ continu spécifique, la bande est ajoutée à cet axe, avec la portée spécifiée.
    
    Lorsque vous déposez la ligne dans la zone cible, Tableau affiche une boîte de dialogue :
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Version de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b></td><td><b>Version Web</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/addline2.png" style="text-align: center;" alt="Une boîte de dialogue avec des options pour modifier les lignes, les bandes ou les boîtes de référence."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/reference_lines_web3.png" alt="Boîte de dialogue Modifier la ligne pour une ligne, une bande ou une ligne de distribution."></p></td></tr></tbody></table>
2. L’option Ligne est déjà sélectionnée en haut de la boîte de dialogue.
3. Sélectionnez un champ continu dans le champ Valeur qui servira de base à votre ligne de référence.Vous pouvez également sélectionner un paramètre.
    
    Il n’est pas possible de sélectionner un champ continu qui n’est pas utilisé actuellement comme base pour votre ligne de référence dans la vue.Si vous souhaitez utiliser un champ continu de ce type, procédez ainsi :
    
    1. Faites glisser le champ continu depuis le volet Données vers la cible Détails sur la fiche Repères.
    2. Modifiez l’agrégation du champ continu si nécessaire.
        
        Cela ne modifiera pas la vue, mais vous permettra d’utiliser ce champ continu comme base pour votre bande de référence.
    3. Cliquez sur la bande de référence dans la vue et sélectionnez Modifier pour rouvrir la boîte de dialogue Modifier la ligne.
4. Sélectionnez une agrégation.Les agrégations affichées dépendent du champ continu que vous sélectionnez :
    
    - **Total** : place une ligne au niveau de l’agrégation de toutes les valeurs de la cellule, du volet ou de la totalité de la vue.Cette option est particulièrement utile lors du calcul d’une moyenne pondérée plutôt que d’une moyenne de moyennes.Elle est également utile lorsque vous travaillez avec un calcul comprenant une agrégation personnalisée.Le total est calculé à l’aide des données sous-jacentes et se comporte de la même manière que lors de la sélection de l’une des options de total du menu Analyse.
    - **Somme** : place une ligne au niveau de la valeur SUM de toutes les valeurs de la cellule, du volet ou de la totalité de la vue.
    - **Constante** : place une ligne au niveau de la valeur indiquée sur l’axe.
    - **Minimum** : place une ligne au niveau de la valeur minimum.
    - **Maximum** : place une ligne au niveau de la valeur maximum.
    - **Moyenne** : place une ligne au niveau de la valeur de moyenne le long de l’axe.
    - **Médiane** : place une ligne au niveau de la valeur médiane.
5. Sélectionnez le mode d’étiquetage de la ligne :
    
    - **Aucune** : sélectionnez cette option si vous ne souhaitez pas afficher d’étiquette pour la ligne de référence.
    - **Valeur** : sélectionnez cette option pour afficher une étiquette représentant la valeur de la ligne sur l’axe.
    - **Calcul** : sélectionnez cette option pour afficher le nom du champ qui est la base de votre ligne de référence et de tout calcul effectué.
    - **Personnalisée** : sélectionnez cette option pour créer une étiquette personnalisée dans la zone de texte.Vous pouvez utiliser le menu situé à droite de la zone de texte pour insérer des valeurs comme le calcul ou la valeur.Vous pouvez également taper du texte directement dans cette zone, pour pouvoir créer une valeur comme `<Field Name> = <Value>`.
6. Sélectionnez la manière dont vous souhaitez afficher l’infobulle.
    - **Aucune** : sélectionnez cette option si vous ne souhaitez pas afficher d’infobulle pour la ligne de référence.
    - **Automatique** : sélectionnez cette option pour afficher l’infobulle par défaut pour la ligne de référence.
    - **Personnalisée** : sélectionnez cette option pour créer une étiquette personnalisée dans l’infobulle.Vous pouvez utiliser le menu situé à droite de la zone de texte pour insérer des valeurs comme le calcul ou la valeur.Vous pouvez également taper du texte directement dans cette zone, pour pouvoir créer une valeur comme `<Field Name> = <Value>`.
7. Spécifiez s’il faut afficher la ligne avec un intervalle de confiance, juste la ligne ou juste l’intervalle de confiance.
    
    Les bandes de distribution avec intervalle de confiance appliquent une couleur sur la région où la moyenne de la population coïncide _n%_ du temps. _n_ représente la valeur que vous sélectionnez dans la liste déroulante sur la droite.Vous pouvez choisir l’une des valeurs numériques indiquées ou sélectionner un paramètre.
    
    ![Un menu déroulant avec différentes options pour la moyenne, y compris 95.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reference_lines_web4.png)
    
    Plus la valeur que vous sélectionnez est élevée, plus les bandes seront larges.
8. Dans Tableau Desktop, vous pouvez également spécifier des options de mise en forme pour les lignes.
    
    ![Une boîte de dialogue avec des options de mise en forme d’une ligne, y compris le type, la couleur et l’épaisseur de la ligne.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/addline5.png)
9. Vous avez également la possibilité d’ajouter une couleur de remplissage au-dessus et en dessous de la ligne.
    
    ![La boîte de dialogue de mise en forme des lignes affiche les options de remplissage au-dessus et au-dessous des lignes avec une palette de couleurs de 18 nuances, du noir profond au bleu pâle.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/addline6.png)
    
    Lorsque vous affichez une ligne et un intervalle de confiance, la trame de fond devient plus sombre dans les limites de l’intervalle de confiance et plus clair au-delà :
    
    ![Boîte à moustaches illustrant l’utilisation médiane d’Internet par zone géographique et lignes ajoutées aux niveaux de confiance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/addline8.png)
    
    Lorsque vous affichez un intervalle de confiance sans ligne, les couleurs de remplissage sont ignorées.Vos paramètres sont appliqués si vous décidez d’afficher une ligne ultérieurement.
10. Spécifiez s’il faut Afficher la ligne recalculée pour les points de données sélectionnés ou mis en surbrillance.Pour plus d’informations, consultez [Comparer les données de repère avec des lignes recalculées](https://help.tableau.com/current/public/desktop/fr-fr/data_explore_analyze_interact.htm#RecalcLines).

## Ajouter des bandes de référence

Les bandes de référence sont des zones de couleur situées derrière les repères de la vue entre deux valeurs constantes ou calculées de l’axe.Vous pouvez ajouter des bandes de référence à n’importe quel axe continu dans la vue.

**Pour ajouter une bande de référence :**

1. Faites glisser Bande de référence depuis le volet Analyse dans la vue.Tableau affiche les destinations possibles.Les choix disponibles varient selon le type de l’objet et la vue active.
    
    Dans un cas simple, la zone de dépôt ne vous propose que trois options :
    
    ![Faire glisser et déposer une bande de référence.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reference_bands_simple_drop_web.png)
    
    Les termes Table, Volet et Cellule définissent la portée de l’objet :
    
    ![Trois graphiques à barres comparant les ventes de trois régions en 2009 et 2010, avec les ventes moyennes pour l’ensemble de la table, par volet et par cellule.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reflines_scope1.png)
    
    Dans une vue plus complexe, par exemple une vue contenant des axes doubles, Tableau affiche une zone de dépôt cible étendue de ce type :
    
    ![Ajouter une option de bande de référence avec le type Table, Volet et Cellule.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reference_bands_notsimple_drop_web.png)
    
    Si vous déposez l’élément dans l’une des trois zones de plus grande dimension dans l’en-tête, un ensemble distinct de bandes est ajouté pour chaque champ continu dans la vue :
    
    ![Prévisions de ventes pour les segments grand public, entreprises et bureau à domicile, par mois.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reference_bands_web2.png)
    
    Mais si vous déposez l’objet dans l’une des zones inférieures situées dans l’alignement d’un champ spécifique, la bande est ajoutée sur cet axe, avec la portée spécifiée.
    
    Lorsque vous déposez la bande dans la zone cible, Tableau affiche une boîte de dialogue :
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Version de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b></td><td><b>Version Web</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/addband2.png" style="text-align: center;" alt="Une boîte de dialogue permettant de modifier les lignes, bandes ou boîtes de référence dans un graphique."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/reference_bands_web3.png" alt="Un formulaire de modification de bande, avec des options pour les valeurs minimum et maximum, et la possibilité de recalculer la bande pour les données sélectionnées."></p></td></tr></tbody></table>
2. La zone Bande est déjà sélectionnée en haut de la boîte de dialogue.
3. Sélectionnez deux champs continus qui serviront de base pour votre bande de référence, un dans chaque champ Valeur.Vous pouvez également sélectionner un paramètre dans les listes déroulantes.Ne sélectionnez pas le même champ continu ni la même agrégation dans les deux zones.
    
    Il n’est pas possible de sélectionner un champ continu qui n’est pas utilisé actuellement comme base à une bande de référence dans la vue.Si vous souhaitez utiliser un champ continu de ce type, procédez ainsi :
    
    1. Faites glisser le champ continu depuis le volet Données vers la cible Détails sur la fiche Repères.
    2. Modifiez l’agrégation du champ continu si nécessaire.
        
        Cela ne modifiera pas la vue, mais vous permettra d’utiliser ce champ continu comme base pour votre bande de référence.
    3. Cliquez sur la bande de référence dans la vue et sélectionnez Modifier pour rouvrir la boîte de dialogue Modifier la bande et sélectionnez le champ continu dans la zone Valeur (De) et un autre dans la zone Valeur (À).
4. Sélectionnez un calcul pour chaque valeur.Les agrégations affichées dépendent du champ continu que vous sélectionnez :
    
    - **Total** : étend la bande à une valeur au niveau de l’agrégation de toutes les valeurs de la cellule, du volet ou de la totalité de la vue.Cette option est particulièrement utile lors du calcul d’une moyenne pondérée plutôt que d’une moyenne de moyennes.Elle est également utile lorsque vous travaillez avec un calcul comprenant une agrégation personnalisée.Le total est calculé à l’aide des données sous-jacentes et se comporte de la même manière que lors de la sélection de l’une des options de total du menu Analyse.
    - **Somme** : étend la bande au niveau de la valeur SUM de toutes les valeurs de la cellule, du volet ou de la totalité de la vue.
    - **Constante** : étend la bande au niveau de la valeur indiquée sur l’axe.
    - **Minimum** : étend la bande au niveau de la valeur minimum.
    - **Maximum** : étend la bande au niveau de la valeur maximum.
    - **Moyenne** : étend la bande au niveau de la valeur de moyenne le long de l’axe.
    - **Médiane** : étend la bande au niveau de la valeur médiane.
5. Sélectionnez le mode d’étiquetage des bandes :
    
    - **Aucune** : sélectionnez cette option si vous ne souhaitez pas afficher d’étiquette pour la bande de référence.
    - **Valeur** : sélectionnez cette option pour afficher une étiquette représentant la valeur de la bande sur l’axe.
    - **Calcul** : sélectionnez cette option pour afficher le nom du champ continu qui est la base de votre bande de référence et tout calcul effectué.
    - **Personnalisée** : sélectionnez cette option pour créer une étiquette personnalisée dans la zone de texte.Vous pouvez utiliser le menu situé à droite de la zone de texte pour insérer des valeurs comme le calcul ou la valeur.Vous pouvez également taper du texte directement dans cette zone, pour pouvoir créer une valeur comme `<Field Name> = <Value>`.
6. Sélectionnez la manière dont vous souhaitez afficher l’infobulle.
    
    - **Aucune** : sélectionnez cette option pour ne pas afficher d’infobulle pour la bande de référence.
    - **Automatique** : sélectionnez cette option pour afficher l’infobulle par défaut pour la bande de référence.
    - **Personnalisée** : sélectionnez cette option pour créer une étiquette personnalisée dans l’infobulle.Vous pouvez utiliser le menu situé à droite de la zone de texte pour insérer des valeurs comme le calcul ou la valeur.Vous pouvez également taper du texte directement dans cette zone, pour pouvoir créer une valeur comme `<Field Name> = <Value>`.

1. Dans Tableau Desktop, vous pouvez également spécifier des options de mise en forme pour les bandes.Vous pouvez marquer les deux valeurs avec une ligne ou sélectionner une couleur de trame de fond à appliquer pour la bande.
    
    ![Une boîte de dialogue pour modifier des bandes avec des options de couleur de ligne et d’arrière-plan.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/addband8.png)
2. Spécifiez s’il faut Afficher la ligne recalculée pour les points de données sélectionnés ou mis en surbrillance.Pour plus d’informations, consultez [Comparer les données de repère avec des lignes recalculées](https://help.tableau.com/current/public/desktop/fr-fr/data_explore_analyze_interact.htm#RecalcLines).

## Ajouter des distributions de référence

Lorsque vous ajoutez une distribution de référence, vous spécifiez une ou deux valeurs, voire plus.Avec une valeur, le résultat est une ligne. Avec deux valeurs ou plus, le résultat est un ensemble de une, deux ou plusieurs bandes.

**Pour ajouter une distribution de référence :**

1. Faites glisser Bande de distribution à partir du volet Analyse dans la vue.Tableau affiche les destinations possibles.Les choix disponibles varient selon le type de l’objet et la vue active.
2. Sélectionnez l’étendue de la distribution.Les termes Table, Volet et Cellule définissent la portée de l’objet :
    
    ![Trois graphiques à barres comparant les ventes de trois régions en 2009 et 2010, avec les ventes moyennes pour l’ensemble de la table, par volet et par cellule.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reflines_scope1.png)
3. Sélectionnez le calcul qui sera utilisé pour créer la distribution :
    
    - **Pourcentages** : applique une ombre à l’intervalle dans lequel se trouvent les pourcentages de valeurs indiqués.Insérez une virgule pour séparer deux valeurs de pourcentage ou plus (par exemple, `60, 80`), puis indiquez la mesure et l’agrégation à utiliser pour les pourcentages.
        
        ![Une boîte de dialogue affichant des pourcentages de calcul de 60 %, 80 %](/tableau/current/fr-fr/public/desktop/fr-fr/Img/distribution6.png)
    - **Centiles** : applique une couleur sur les intervalles pour les centiles spécifiés.Sélectionnez _Entrer une valeur_ dans la liste déroulante Valeur, puis entrez deux valeurs numériques ou plus, en les délimitant par des virgules (par exemple `60,80` ou `25, 50, 75`).
    - **Quantiles** : divise la vue en un nombre défini de quantiles en utilisant une trame de fond et des lignes.Lorsque vous sélectionnez ce calcul, vous devez également spécifier le nombre de quantiles (de 3 à 10, inclus).Par exemple, si vous sélectionnez 3, Tableau calcule les limites entre le premier, le deuxième et le troisième tercile en appelant la fonction générale quantile et en demandant les quantiles 33,33 et 66,66.Tableau applique ensuite une couleur différente pour les trois terciles.
        
        Tableau utilise une estimation de type 7 à la norme R pour calculer les quantiles et les centiles.
    - **Écart-type** : ajoute des lignes et une couleur pour indiquer le nombre défini d’écarts-types au-dessus et en dessous de la moyenne.Lorsque vous sélectionnez cette option, vous devez indiquer le facteur, qui correspond au nombre d’écarts-types, et si le calcul est effectué sur un échantillon ou la population.
4. Indiquez la façon dont vous souhaitez étiqueter les bandes de distribution :
    
    - **Aucune** : sélectionnez cette option si vous ne souhaitez pas afficher d’étiquette pour les bandes de distribution.
    - **Valeur** : sélectionnez cette option pour afficher une étiquette représentant la valeur de la bande de distribution sur l’axe.
    - **Calcul** : sélectionnez cette option pour afficher le nom du champ continu qui est la base de votre bande de distribution et de tout calcul effectué.
    - **Personnalisée** : sélectionnez cette option pour créer une étiquette personnalisée dans la zone de texte.Vous pouvez utiliser le menu situé à droite de la zone de texte pour insérer des valeurs comme le calcul ou la valeur.Vous pouvez également taper du texte directement dans cette zone, pour pouvoir créer une valeur comme `<Field Name> = <Value>`.
5. Spécifiez s’il faut Afficher la bande recalculée pour les points de données mis en surbrillance ou sélectionnés.Pour plus d’informations, consultez [Comparer les données de repère avec des lignes recalculées](https://help.tableau.com/current/public/desktop/fr-fr/data_explore_analyze_interact.htm#RecalcLines) dans l’aide en ligne de Tableau Desktop.

## Ajouter un graphique à puces

Les distributions de référence peuvent également être utilisées pour créer des graphiques à puces.Un graphique à puces est une variation d’un graphique à barres développé pour remplacer les jauges et les mètres des tableaux de bord.Le graphique à puces est généralement utilisé pour comparer une mesure principale à une ou plusieurs autres mesures dans un contexte de plages de performance qualitatives comme « faible », « satisfaisant » et « bon ».Pour créer un graphique à puces, ajoutez deux lignes de référence : une distribution pour indiquer les plages de performances qualitatives et une ligne pour indiquer la cible.La procédure suivante utilise le bouton Montre-moi pour faciliter l’opération.

1. Sélectionnez une ou plusieurs dimensions et deux mesures dans le volet Données.Le graphique à puces comparera les valeurs de mesure.Par exemple, budget vs. actuel, actuel vs. objectif, etc. Sélectionnez plusieurs champs dans le volet Données, maintenez la touche Ctrl à mesure que vous cliquez sur les champs.Si vous utilisez le classeur Exemple - Hypermarché, vous pouvez sélectionner les champs suivants :
    
    ![Une liste de dimensions et de mesures de l’ensemble de données Hypermarché, avec la catégorie et la sous-catégorie de produit sélectionnées, ainsi que les mesures de profit et de vente.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/bulletgraph1web.png)
2. Cliquez sur le bouton **Montre-moi** de la barre d’outils.
    
    ![Volet Données avec la dimension Date de commande et la mesure Profit mises en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/example6b_10.0.png)
3. Sélectionnez **Graphique à puces** dans le volet Montre-moi.
    
    ![Volet Montre-moi avec plusieurs options de type de visualisation disponibles.Les graphiques à puces sont sélectionnés et le texte indique « Pour les graphiques à puces, essayer 0 ou plusieurs dimensions, ou 2 mesures. »](/tableau/current/fr-fr/public/desktop/fr-fr/Img/bulletgraph3_10.0.png)

Tableau ajoute une distribution de référence définie à 60 % et 80 % de la moyenne de la mesure de l’étagère Détail.Il ajoute également une ligne de référence qui marque la moyenne de cette même mesure.L’autre mesure est placée sur l’étagère des lignes.

![Un graphique à puces affichant le profit par catégorie et sous-catégorie.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/bulletgraph4.png)

Vous pouvez modifier ces éléments pour modifier leur définition.Par exemple, vous pouvez ajouter 100% pour définir des valeurs de bande de distribution ou tracer une ligne au niveau d’une valeur constante.Cliquez sur le bord extérieur, sur une bande de distribution ou sur la ligne, puis sélectionnez Modifier.

## Ajouter une boîte à moustaches

Dans Tableau Desktop, mais non sur le Web, vous pouvez ajouter des boîtes à moustaches à un axe continu.

Utilisez les boîtes à moustaches, également appelés diagrammes de Tukey, pour afficher la distribution des valeurs le long d’un axe.

Les boîtes indiquent la moitié, soit 50 %, des données (les deux quartiles du milieu de la distribution des données). Vous pouvez configurer des lignes, appelées _moustaches_, pour afficher tous les points dans 1,5 fois l’écart interquartile (1,5 fois la largeur de la boîte adjacente) ou l’étendue maximale des données, comme ci-dessous :

![Une boîte à moustaches affichant le poids moyen par sexe.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot1.png)

Les boîtes à moustaches sont également disponibles dans le volet Montre-moi lorsque la vue comporte au moins une mesure :

![Grille Montre-moi des options de graphiques avec sélection de l’option de création d’une boîte à moustaches.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot2.png)

Pour plus d’informations sur le volet Montre-moi, reportez-vous à [Utiliser Montre-moi pour démarrer une vue](https://help.tableau.com/current/public/desktop/fr-fr/buildauto_showme.htm).

**Pour ajouter une boîte à moustaches :**

1. Cliquez avec le bouton droit de la souris (Ctrl+clic sur Mac) sur un axe quantitatif, puis sélectionnez Ajouter une ligne de référence.
    
    ![Menu contextuel pour un axe de graphique, avec des options pour modifier la plage de l’axe, sélectionner des repères, synchroniser l’axe, mettre en forme l’axe, afficher l’en-tête et ajouter une ligne de référence.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/addline1.png)
2. Dans la boîte de dialogue Ajouter une ligne, bande ou boîte à moustaches, sélectionnez Boîte à moustaches.
    
    ![Une boîte de dialogue avec des options pour ajouter une ligne, une bande, une distribution ou une boîte à moustaches.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot3.png)
3. Dans la zone Options du diagramme, configurez les moustaches :
    
    - Données dans 1,5 fois l’écart interquartile - les moustaches sont configurées pour valoir 1,5 fois l’écart interquartile (1,5 la largeur de la boîte adjacente).La boîte à moustaches obtenue est dite schématique.
    - Étendue maximale des données - les moustaches s’étendent jusqu’au point de données le plus éloigné (repère) de la distribution.La boîte à moustaches obtenue est dite squelettique.
4. Indiquez si vous souhaitez Masquer les repères sous-jacents (sauf données atypiques), c’est-à-dire tous les repères à l’exception de ceux situés au-delà des moustaches.
5. Configurer l’apparence du diagramme en sélectionnant des options de style, de remplissage, de bordure et des moustaches.

### Alternatives à la boîte à moustaches : Différence entre Montre-moi et Ajouter une ligne, bande ou boîte de référence

Il existe une différence entre l’ajout d’une boîte à moustaches avec le volet Montre-moi et cette même opération à l’aide de la commande Ajouter une ligne, bande ou boîte à moustaches : avec Montre-moi, la boîte à moustaches constitue votre visualisation, alors qu’avec l’option Ajouter une ligne, bande ou boîte à moustaches, vous ajoutez une boîte à moustaches à une visualisation existante.Par exemple, créez la vue suivante en sélectionnant d’abord une vue circulaire dans Montre-moi, puis en ajoutant une boîte à moustaches à l’aide de la commande Ajouter une ligne de référence :

![Une boîte à moustaches avec des cercles orange.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot4.png)

## Modifier des lignes de référence, des bandes et des distributions

Vous pouvez modifier des lignes, des bandes ou des distributions existantes.Pour cela, cliquez sur une ligne ou sur le bord extérieur d’une bande et sélectionnez Modifier pour rouvrir la boîte de dialogue de modification de cet objet.

![Un graphique en courbes des prévisions de ventes grand public avec un menu déroulant permettant d’ajuster ou de supprimer la valeur maximum.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/reference_lines_web5.png)

## Modifier des lignes, des bandes ou des distributions

Pour supprimer une ligne, une bande ou une distribution de référence, cliquez sur une ligne ou sur le bord extérieur d’une bande et sélectionnez Supprimer.Vous pouvez également faire glisser une ligne ou une bande en dehors de la vue.