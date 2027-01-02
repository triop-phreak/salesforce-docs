---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cda2d63be39394afb11ffff1a59930cc1229b06d5760712f8e964108b6b742d8
title: Actions de paramètres
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/actions_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/actions_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bede04090a5d179c53150d999e3ce748b5e8c4a21245ff42309df49e8d091197
description: Configure parameter actions so users change parameter values by selecting marks in a viz.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Actions de paramètres

Utilisez les actions de paramètres pour permettre à votre public de modifier une valeur de paramètre par interaction directe avec une visualisation, par exemple en cliquant sur un repère ou en le sélectionnant. Vous pouvez utiliser des actions de paramètres avec des lignes de référence, des calculs, des filtres et des requêtes SQL, et personnaliser l’affichage des données dans vos visualisations.

Les actions de paramètres ouvrent de nouvelles possibilités pour la création de valeurs et de statistiques résumées sans utiliser de calculs. Vous pouvez définir des actions de paramètres pour permettre aux utilisateurs de sélectionner plusieurs repères qui sont automatiquement agrégés en une seule valeur de paramètre. Par exemple, une action de paramètre pourrait afficher l’AVG (Ventes) ou le COUNTD(Commandes) pour les repères actuellement sélectionnés.

Pour des exemples d’utilisation des actions de paramètres, consultez [Exemples d’actions de paramètres](#Examples).

![Par exemple, une action de paramètre affiche AVG (Ventes) ou COUNTD(Commandes) comme repères actuellement sélectionnés.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter_actions_overview.gif)

Vous pouvez créer des actions de paramètre dans Tableau Desktop, Tableau Cloud et Tableau Server.

Lorsque vous définissez une action de paramètre, elle doit inclure :

- Les feuilles source auxquelles elle s’applique.
- Le comportement de l’utilisateur qui exécute l’action (au survol, à la sélection, sur le menu).
- Le paramètre cible, le champ source et l’agrégation correspondante (le cas échéant).

Le paramètre référencé dans l’action doit également être référencé dans une partie de la visualisation. Vous pouvez procéder de différentes manières, par exemple en référençant le paramètre dans un champ calculé ou dans une ligne de référence utilisée dans le visualisation. Vous pouvez également créer une vue qui utilise un champ source auquel il est fait référence dans l’action de paramètre.

## Étapes générales pour la création d’actions de paramètres

1. Créez un ou plusieurs paramètres. Pour plus d’informations, consultez [Créer des paramètres](https://help.tableau.com/current/public/desktop/fr-fr/parameters_create.htm).
2. **Facultatif** : selon le comportement que vous souhaitez mettre à la disposition des utilisateurs pour leur analyse, vous pouvez souhaiter créer un champ calculé utilisant le paramètre. Pour des détails sur la création de champs calculés, consultez [Créer un champ calculé](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_create.htm#Create).
3. Créez une visualisation qui utilisera les actions de paramètres.
    
    Par exemple, si vous créez un champ calculé utilisant le paramètre, créez la vue en utilisant ce champ calculé. Vous pouvez également faire glisser un champ que vous souhaitez lier au paramètre dans la vue.
4. Créez une [action de paramètre](#Create) qui utilise un paramètre. Vous pouvez créer plusieurs actions de paramètres dans des objectifs différents. L’action du paramètre doit se référer au nom de la feuille de la visualisation, au nom du paramètre et au champ source auquel le paramètre sera associé.
5. Testez l’action de paramètre et ajustez ses paramètres ou autres éléments associés dans votre visualisation comme nécessaire pour obtenir le comportement souhaité pour votre public.

**Remarque** : Il est utile de comprendre comment vous pouvez utiliser les paramètres dans Tableau avant de commencer à les utiliser dans les actions de paramètres. Pour plus d’informations :

- Lisez la rubrique d’aide [Créer des paramètres](https://help.tableau.com/current/public/desktop/fr-fr/parameters_create.htm) et les rubriques d’aide relatives aux paramètres.
- Consultez [Utiliser des paramètres pour ajouter plusieurs vues à votre visualisation](http://www.tableau.com/fr-fr/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) sur le [blog](https://www.tableau.com/fr-fr/about/blog) de Tableau, ainsi que plusieurs rubriques pratiques sur l’utilisation des paramètres sur le site Web [Data School](https://www.thedataschool.co.uk/), par exemple [Quatre étapes de création d’un paramètre](https://www.thedataschool.co.uk/tom-prowse/4-steps-to-creating-a-parameter/) (en anglais).
- Pour une présentation détaillée, visionnez [Paramètres | Que de découvertes !](https://youtu.be/Xk9HnpmWtsU) (en anglais). (en anglais) (45 minutes).

## Créer une action de paramètre

1. Dans une feuille de calcul, sélectionnez Feuille de calcul >Actions. Dans un tableau de bord, sélectionnez Tableau de bord >Actions.
2. Dans la boîte de dialogue Actions, cliquez sur Ajouter une action puis sélectionnez Modifier le paramètre.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameter_add.png)
3. Dans la boîte de dialogue Actions, entrez un nom descriptif pour l’action.
4. Sélectionnez une feuille source ou une source de données. La feuille actuelle est sélectionnée par défaut. Si vous sélectionnez une source de données ou un tableau de bord, vous pouvez sélectionner des feuilles individuelles à l’intérieur.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter-action-update3.png)
5. Sélectionnez la manière dont les utilisateurs vont exécuter l’action.
    
    - Au survol : s’exécute lorsqu’un utilisateur survole un repère dans la vue avec le curseur de la souris. Expose également une option pour l’action dans l’infobulle du repère.
    - À la sélection : s’exécute lorsqu’un utilisateur clique sur un repère ou en sélectionne plusieurs dans la vue.
    - Sur le menu : s’exécute lorsqu’un utilisateur fait un clic droit (macOS : Ctrl+clic) sur un repère sélectionné dans la vue, puis sélectionne une option dans le menu contextuel. Expose également une option pour l’action dans l’infobulle du repère.
6. Sous Cible, spécifiez le paramètre cible et un champ source. Tous les paramètres du classeur sont disponibles dans la liste Paramètre .
    
    Pour permettre à vos utilisateurs de sélectionner plusieurs repères qui seront agrégées en une seule valeur de paramètre, sélectionnez un type d’agrégation.
    
    **Remarque** : si vous voulez que vos utilisateurs puissent sélectionner plusieurs repères, vous devez sélectionner une agrégation. Si l’option Agrégation est définie sur Aucune et que plusieurs repères contenant des valeurs différentes pour le champ source sont sélectionnées, l’action de paramètre ne sera pas exécutée.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter-action-update1.png)
    
    L’agrégation que vous sélectionnez pour l’action de paramètre peut être différente de l’agrégation utilisée pour ce champ dans la vue. Par exemple, vous pouvez créer une vue qui utilise SUM(Ventes), mais paramétrer le champ source Ventes référencé dans l’action de paramètre de manière à utiliser Moyenne pour l’agrégation. Notez que si vous modifiez ensuite l’agrégation du champ Ventes dans la vue sur AVG(Ventes), vous devez mettre à jour l’action de paramètre afin de référencer à nouveau la zone Ventes.
7. Spécifiez ce qui se passe lorsque la sélection est effacée.
    
    - Conserver la valeur actuelle - La valeur actuelle du paramètre restera dans la vue.
    - Définir la valeur sur - La valeur du paramètre revient à la valeur indiquée.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter-action-update2.png)
8. Cliquez sur OK pour enregistrer vos modifications et revenir à la vue.
9. Testez l’action de paramètre en interagissant avec la visualisation. Modifiez certains paramètres pour que l’action ajuste le comportement comme nécessaire.

## Exemples d’actions de paramètres

Les exemples suivants montrent comment utiliser les actions de paramètres, mais ce n’est que le début de nombreuses possibilités. Pour pouvoir suivre ces exemples, vous devez maîtriser la création et l’utilisation des paramètres et des champs calculés. Pour plus d’informations, consultez [Créer des paramètres](https://help.tableau.com/current/public/desktop/fr-fr/parameters_create.htm) et [Créer un champ calculé](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_create.htm#Create).

Pour d’autres exemples d’utilisation des actions de paramètres, consultez :

- [Comment et quand utiliser les actions de paramètres](https://www.tableau.com/fr-fr/about/blog/2019/5/parameter-actions-extend-interactivity)
- [Actions de paramètres : Navigateur KPI](https://medium.com/@flymperopoulos/parameter-actions-kpi-navigator-8457b397be25)
- [Actions de paramètres : Comparaison d’une année sur l’autre](https://medium.com/@flymperopoulos/parameter-actions-year-over-year-comparison-320a9a896553)
- [Actions de paramètres : Analyse par couches](https://medium.com/@flymperopoulos/parameter-actions-layered-analysis-5f274728523e)
- [Actions de paramètres : Concaténation](https://medium.com/@flymperopoulos/parameter-actions-concatenation-e0c9ec82a34e)
- [3 façons créatives d’utiliser les actions des paramètres Tableau](https://playfairdata.com/3-creative-ways-to-use-tableau-parameter-actions/) du Zen Master Tableau Ryan Sleeper sur le site Web [PlayfairData](https://playfairdata.com/).
- [Aperçu des actions de paramètres dans Tableau](https://vizpainter.com/parameter-actions-in-tableau-2019-2-sneak-peek/) du Zen Master Tableau Joshua Milligan sur le site Web [VizPainter](https://vizpainter.com/) .

### Rendre les lignes de référence dynamiques

Cet exemple montre comment vous pouvez utiliser une action de paramètre pour mettre à jour une ligne de référence de manière interactive, sans utiliser de calcul.

Les lignes de référence fournissent un moyen pratique de comparer les valeurs dans une visualisation. Vous pouvez ensuite utiliser des actions de paramètres pour rendre les lignes de référence dynamiques. Vous pouvez associer la ligne de référence à un paramètre, puis utiliser une action de paramètre pour rendre le paramètre interactif. À mesure que vos utilisateurs interagissent avec la vue, les lignes de référence se mettent à jour automatiquement pour fournir davantage de contexte aux données.

![Mise à jour d’une action de paramètre sur une visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_reflineupdate.gif)

Les zones suivantes sont utilisées dans cette vue.

![Un graphique en courbes de séries chronologiques affiche la valeur des ventes sur six mois pour les pommes, les agrumes et les poires sur quatre marchés différents.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_fields.png)

Détails d’exemples de lignes de référence dynamiques

1. Créez le paramètre. Le paramètre s’appelle _Seuil_. Le type de données est défini sur Flottant.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_reflineparam.png)
2. Créez une ligne de référence qui utilise le paramètre Seuil. L’étiquette est définie sur Valeur. L’option Remplir ci-dessous est définie sur la couleur gris clair.

![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_referenceline.png)

4. Créez une action de paramètre. Cette action fait référence au paramètre Seuil et au champ Valeurs. L’action s’exécute au survol.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_reflineaction.png)
5. Testez l’action de paramètre dans la feuille. Le survol d’un repère dans la vue met à jour la ligne de référence pour voir comment cette valeur apparaît dans le contexte des autres catégories de données.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter_actions_reflinetest.gif)

### Afficher une hiérarchie sélective

Cet exemple montre comment vous pouvez utiliser une action de paramètre référencée par un champ calculé pour permettre à votre public de contrôler les informations affichées dans une vue.

![Par exemple, une action de paramètre affiche AVG (Ventes) ou COUNTD(Commandes) comme repères actuellement sélectionnés.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter_actions_overview.gif)

Une utilisation courante pour les paramètres consiste à utiliser un paramètre pour modifier la valeur d’entrée dans un calcul. Cet exemple utilise un paramètre _ChooseAType_ pour le type de fruit et un champ calculé _Varieties_ qui renvoie les variétés pour le type de fruit. Le champ calculé a été ajouté à la vue au lieu du champ original _Fruit variety_. Les utilisateurs peuvent sélectionner un type de fruit à l’aide d’une commande de paramètre pour modifier le type de fruit et les variétés affichées.

![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameter_example_display1.png)

Utilisation d’un paramètre avec un calcul et une commande de paramètre pour modifier une valeur de paramètre de manière interactive

C’est une façon de permettre à vos utilisateurs d’explorer les données de la vue. Des actions de paramètres rendent ce même scénario possible, mais avec des fonctionnalités et des avantages supplémentaires. Lorsque vous créez une action de paramètre qui met à jour la valeur du paramètre en fonction de l’interaction d’un utilisateur avec les repères dans la vue :

- L’interaction de l’utilisateur avec la visualisation est plus naturelle. Vos utilisateurs peuvent rester dans le flux d’exploration des données. Plutôt que de devoir interagir avec une commande de paramètre, vos utilisateurs peuvent survoler une visualisation ou cliquer dessus pour mettre à jour la valeur du paramètre.
- Si la source de données est mise à jour à un moment donné ultérieur et que d’autres valeurs de type et de variété de fruits sont ajoutées, ces valeurs sont automatiquement affichées dans la visualisation et sont automatiquement disponibles pour le paramètre.

Pour incorporer des actions de paramètres, cet exemple utilise une deuxième feuille _(Fruit Type_) qui contient les noms des types de fruits. Les deux feuilles _(Fruit Type_ et _Varieties_) sont combinées dans un tableau de bord_(Fruits_).

Détails de l’exemple de hiérarchie sélective

1. Le classeur présenté dans l’image ci-dessus utilise le paramètre _ChooseAType_ et le champ calculé _Varietes_.
    
    Le paramètre _ChooseAType_ est défini de manière à autoriser _Toutes les valeurs_.
    
    ![Boîte de dialogue Modifier les paramètres avec des champs pour le nom, le type de données, la valeur actuelle, le format d’affichage et les valeurs autorisées.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameter_display5.png)
    
    Le champ calculé _Varietes_ fait référence au paramètre _ChooseAType_ pour afficher les valeurs du champ _Fruit variety_ en fonction de la valeur actuelle sélectionnée pour _Fruit type_.
    
    ![La boîte de dialogue permettant de créer un champ calculé.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameter_display6.png)
2. Le classeur utilise une action de paramètre appelée _Select Fruit_. Pour créer l’action de paramètre, l’auteur a cliqué sur une feuille, puis sélectionné Feuille de travail > Actions > Ajouter une action > Modifier le paramètre.
    
    L’action utilise la source de données Fruit. Comme le paramètre et le calcul doivent tous deux connaître le champ _Fruit type_ pour fonctionner, les feuilles _Fruit Type_ et _Varietes_ doivent être sélectionnées.
    
    ![Boîte de dialogue Modifier l’action de paramètre avec des options permettant de nommer, de choisir la feuille source et d’exécuter des actions.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameter_display3.png)
    
    Le paramètre _ChooseAType_ est associé au champ _Fruit type_ . L’action de paramètre est exécutée chaque fois qu’un utilisateur survole le texte du type de fruit dans le tableau de bord _Fruits_, ou dans la feuille _Fruit type_ .
    
    Dans la feuille _Varietes_, le champ _Fruit type_ se trouve sur l’étagère Lignes, mais l’option Afficher l’en-tête n’est pas cochée dans ce champ pour supprimer l’étiquette du type de fruit de cette vue.
    
    ![Un graphique en courbes affiche le volume des ventes hebdomadaires pour chaque variété de fruits.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameter_display4.png)
3. Testez l’action de paramètre dans le tableau de bord Fruits. Survoler le type de fruit met à jour la vue pour montrer les variétés de ce fruit.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter_actions_display7.gif)

### Afficher des données résumées pour les repères sélectionnés

L’obtention de statistiques résumées pour un sous-ensemble de données est un outil analytique précieux. Cet exemple montre comment utiliser des actions de paramètres agrégées pour des repères sélectionnés afin de générer automatiquement des données résumées.

Cette vue d’une feuille intitulée Options montre les variétés de fruits et leurs marchés cibles.

![Un graphique de formes illustre le prix moyen de divers fruits dans différents points de vente.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_summarydata1.png)

Le champ SUM(Valeurs) doit être présent sur les deux feuilles pour que le paramètre fonctionne. SUM(Valeurs) est placé sur Détails dans la fiche Repères de cette vue.

La vue Options précédente fonctionnera comme un sélecteur pour cette seconde vue, un nuage de points qui trace les mêmes repères par rapport à leur valeur totale et leur quantité. SUM(Valeurs) est placé sur Lignes dans cette vue.

![Un diagramme de dispersion montrant la relation entre la valeur et la quantité de fruits vendus, avec un code couleur pour la variété de fruits et le marché.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_summarydata2.png)

Une action de paramètre sera utilisée pour faire fonctionner les deux vues ensemble dans un tableau de bord.

![Une action de paramètre utilisée pour faire fonctionner les deux vues ensemble dans un tableau de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_summarydata_dashboard.gif)

Détails de l’exemple de données résumées

1. Créez le paramètre. Ce paramètre est appelé _Valeur moyenne_. Le type de données est défini sur Flottant.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_summary_parameter.png)
2. Créez une ligne de référence qui utilise le paramètre Valeur moyenne. L’étiquette est définie sur Personnalisé avec le texte « Valeur moyenne : <Value> ». L’option Ligne est réglée sur la couleur marron.

![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_summary_refline.png)

4. Les deux feuilles sont combinées dans un tableau de bord. Pour créer l’action de paramètre, cliquez sur l’onglet Tableau de bord, puis sélectionnez Tableau de bord > Actions > Ajouter une action > Modifier le paramètre.

L’action est appelée _Valeur moyenne_. Le paramètre cible fait référence au paramètre Valeur moyenne. Le champ source est défini sur SUM(Valeurs) (Fruit).

Le paramètre d’agrégation est l’endroit où l’information statistique résumée entre en jeu. En sélectionnant Moyenne, Médiane, Total, etc., vous définissez le paramètre à mettre à jour avec la statistique de votre choix.

L’agrégation est définie sur Moyenne. Notez également que l’agrégation pour le champ source dans la vue peut être différente de l’agrégation que vous utilisez pour l’action de paramètre.

![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_summarydata_createaction.png)

Si vous le souhaitez, vous pouvez également créer une action de surlignage pour les repères sélectionnés dans la vue Options.

![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_summarydata_highlightaction.png)

11. Testez l’action de paramètre dans le tableau de bord. À mesure que vous sélectionnez des en-têtes et des repères, la ligne de référence se met à jour de manière dynamique et affiche la moyenne des valeurs.
    
    ![Exemple d’action de paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/actions_parameters_summarydata_test.gif)