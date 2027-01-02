---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20de24dafadd7b6a3696aa139545667d30ccd8d6ad845d7ec42c1214cfdc7ef7
title: Créer des vues pour les infobulles (visualisation dans une infobulle)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/viz_in_tooltip.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/viz_in_tooltip.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c3388357132c4ea22e926ceb8d1833d908ce4a7b2e5f03fe0a77d74e3db4bd0
description: Embed a visualization within a tooltip using Viz in Tooltip.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer des vues dans des infobulles (visualisation dans une infobulle)

Lorsque vous créez des vues et recherchez comment révéler des données plus détaillées à votre public, vous pouvez intégrer les visualisations dans des infobulles—également appelées « Visualisations dans les infobulles ».

![Une visualisation dans une infobulle affiche une table lorsque vous survolez un repère dans un graphique à barres.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ViT-basic.png)

Lorsque l’utilisateur survole un repère, l’infobulle affiche les données et détails pertinents d’une autre visualisation filtrée sur ce repère.

Vous pouvez afficher des visualisations associées dans des infobulles pour aider votre public à interagir avec les données de manière différente ou plus approfondie, tout en les conservant dans leur contexte actuel et en maximisant l’espace disponible pour la vue actuelle.

**Visionner une vidéo :** Pour des conseils avancés, visionnez la présentation vidéo gratuite de 55 minutes [Visualisation dans une infobulle avancée](https://youtu.be/0V6PvROxv3s).  
  
Pour savoir comment modifier les infobulles courantes, consultez [Mettre en forme les infobulles](https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific_titlecaption.htm#Format_tooltips).

## Étapes générales de création d’une visualisation dans une infobulle

1. Créez une visualisation dans la feuille de calcul _source_ dans Tableau.
2. Créez une visualisation dans une vue de feuille de calcul _cible_ qui servira de visualisation dans une infobulle. Donnez à la feuille de calcul un nom qui vous aide à l’identifier comme une visualisation dans une infobulle.
3. Dans la feuille de calcul source, cliquez sur Infobulle dans la fiche Repères. Dans l’éditeur d’infobulle, insérez une référence à la feuille de calcul cible de la visualisation dans une infobulle. Pour plus d’informations, consultez [Configurer une visualisation dans une infobulle](#ConfigureViT).
4. **Facultatif :** Masquez la feuille cible pour la visualisation dans une infobulle. Pour plus de détails, consultez [Créer des vues dans des infobulles (visualisation dans une infobulle)](#hidesheet).
5. Testez la visualisation dans une infobulle résultante en survolant divers repères dans la vue de la feuille de calcul source. Si la visualisation dans une infobulle est trop grande pour la fenêtre d’infobulle, ajustez la hauteur et la largeur de la visualisation de feuille de calcul cible. Vous pouvez aussi envisager de simplifier la structure ou les détails de la visualisation cible. Pour plus d’informations, consultez [Modifier la taille de la visualisation dans une infobulle](#Size).

**Remarques :**

Par défaut, la visualisation dans une infobulle est filtrée sur _Tous les champs_. Modifiez le niveau de détail pour la visualisation dans une infobulle en définissant un filtre sur _Champs sélectionnés_. Pour plus d’informations, consultez [Modifier le filtre pour la visualisation dans une infobulle](#Filters).

Dans la version 2023.3 de Tableau et les versions ultérieures, la visualisation dans l’infobulle n’est pas disponible pour les totaux et les totaux généraux.

**Remarque :** par défaut, la visualisation dans une infobulle est filtrée sur _Tous les champs_. Modifiez le niveau de détail pour la visualisation dans une infobulle en définissant un filtre sur _Champs sélectionnés_. Pour plus d’informations, consultez [Modifier le filtre pour la visualisation dans une infobulle](#Filters).  
  
Dans la version 2023.3 de Tableau et les versions ultérieures, la visualisation dans l’infobulle n’est pas disponible pour les totaux et les totaux généraux.

## Configurer une visualisation dans une infobulle

Il vous faudra une visualisation de feuille de calcul _source_ et une visualisation de feuille de calcul _cible_ pour créer une visualisation dans une infobulle.

Ces étapes utilisent l’exemple d’une vue source (une carte représentant les bénéfices de ventes par État) et d’une feuille cible contenant un graphique des bénéfices par sous-catégorie de produit.

### Créer les visualisations source et cible dans une feuille de calcul

1. Dans Tableau, identifiez la feuille de calcul que vous souhaitez utiliser comme visualisation source. Vous pouvez aussi créer une nouvelle visualisation dans une nouvelle feuille de calcul. Ce sera votre vue source.
2. Créez une nouvelle feuille de calcul qui servira de visualisation cible.
    
    Gardez à un minimum le nombre de filtres utilisés dans la vue cible.
3. Nommez la vue cible de manière à pouvoir l’identifier dans une liste d’autres feuilles.

### Insérez une référence à la feuille de calcul cible dans l’infobulle de la feuille de calcul source

1. Dans la feuille source, cliquez sur le bouton Infobulle dans la fiche Repères pour ouvrir l’éditeur d’infobulle.
    
    ![Le volet de l’éditeur d’infobulle.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/vit-tooltipeditor-novit.png)
2. Cliquez sur le menu Insérer dans l’éditeur d’infobulle. Dans le menu Insérer, sélectionnez Feuilles, puis sélectionnez une feuille cible.
    
    Par exemple :
    
    ![Le menu Insérer affichant l’option Feuilles pour sélectionner une feuille cible.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/vit-insert-targetsheet.png)
    
    Le balisage de la visualisation dans une infobulle est automatiquement ajouté. (Dans cet exemple, les champs de balisage d’origine ont été supprimés.)
    
    ![Le balisage de la visualisation dans une infobulle.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/vit-targetsheetmarkup-default.png)
    
    _Exemple de balisage généré automatiquement pour une visualisation dans une infobulle_
    
    Voici le balisage résultant pour cet exemple :
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="300" maxheight="300" filter="<All Fields>">`
    
    Par défaut, la visualisation dans une infobulle est filtrée sur Tous les champs (filtrée sur tous les champs possibles, et sur le niveau de détails le plus spécifique).
    
    Cliquez sur OK.
3. Revenez à la feuille source et testez la visualisation dans une infobulle. Survolez différents repères pour voir la visualisation résultante dans l’infobulle. Apportez les ajustements nécessaires à la vue cible afin d’améliorer la visualisation dans une infobulle.
    
    ![Une visualisation dans une infobulle avant le redimensionnement.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/vit-sourcesheet-test.png)
    
    La visualisation dans une infobulle de cet exemple affiche un message indiquant que certaines données de la vue cible ne sont pas affichées. Si vous voyez ce message, vous pouvez ajuster les paramètres de hauteur et de largeur dans les paramètres de la visualisation dans une infobulle pour agrandir la vue.

## Modifier la taille de la visualisation dans une infobulle

Vous pouvez modifier manuellement les valeurs `maxwidth` et `maxheight` pour redimensionner la visualisation dans l’infobulle. La taille par défaut est de 300 par 300 pixels. Pour modifier la taille, remplacez manuellement `"300"` par une autre valeur. Si vous avez besoin de définir une valeur supérieure à 600 pixels, vous souhaiterez peut-être reconsidérer si la vue cible est une candidate pertinente pour une visualisation dans une infobulle.

1. Dans la feuille source, cliquez sur le bouton Infobulle dans la fiche Repères pour ouvrir l’éditeur d’infobulle.
2. Sélectionnez la valeur de nombre pour `maxwidth` et `maxheight` , et entrez une valeur différente pour la remplacer. Par exemple :
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="500" maxheight="500" filter="<All Fields>">`
3. Cliquez sur OK
    
    ![Une visualisation dans une infobulle après le redimensionnement.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/vit-resized.png)
    
    Exemple de visualisation dans une infobulle définie sur une largeur et hauteur de 500 pixels. L’auteur a créé également davantage d’espace pour le texte de l’en-tête dans la vue de la feuille cible.

## Modifier le filtre pour la visualisation dans une infobulle

Par défaut, la visualisation dans une infobulle est filtrée sur _Tous les champs_. Cela signifie que la vue est filtrée sur toutes les dimensions dans la vue actuelle (hormis les champs dans l’étagère Filtres), au niveau de détail le plus spécifique.

Vous pouvez modifier le niveau de détail pour une visualisation dans une infobulle en définissant un filtre sur Champs sélectionnés, similaire au filtrage Champs sélectionnés dans les Actions de filtre.

1. Dans la feuille source, cliquez sur le bouton Infobulle dans la fiche Repères pour ouvrir l’éditeur d’infobulle.
2. Placez votre curseur dans la valeur de filtre (`filter="<_place cursor here_>"`), puis cliquez sur le menu Insérer pour sélectionner un champ disponible. Ou sinon, remplacez manuellement la valeur <_Tous les champs_\> par le nom d’un champ dans la vue. Par exemple :
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="300" maxheight="500" filter="<State>">`
    
    Vous pouvez aussi filtrer plus d’un champ sélectionné en séparant les noms des champs par une virgule. Par exemple :
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="300" maxheight="500" filter="<Country>,<State>">`
    
    Pour filtrer au niveau de la date, vous devrez inclure la chaîne de caractères qui spécifie le niveau date avec le nom du champ. Par exemple :
    
    `<Sheet name="Tooltip: Profit by Month" maxwidth="300" maxheight="300" filter="<MONTH(Order Date)>">`
    
    **Remarque :** le filtre de date dans le script Visualisation dans une infobulle doit correspondre exactement au niveau de date du champ dans la vue.

## Masquer ou afficher une feuille de calcul Visualisation dans une infobulle

Vous pouvez masquer ou afficher une feuille de calcul utilisée pour une visualisation dans une infobulle avec des options similaires à celles des tableaux de bord et des histoires.

### Masquer une feuille de calcul Visualisation dans une infobulle

**Remarque :** si la feuille source est masquée pour un tableau de bord, vous devez d’abord afficher la feuille de calcul dans son tableau de bord pour y accéder. Pour plus de détails, consultez [Gérer les feuilles dans les tableaux de bord et les histoires](https://help.tableau.com/current/public/desktop/fr-ca/environ_workbooksandsheets_sheets_hideshow.htm).

Pour masquer une feuille de calcul Visualisation dans une infobulle, dans l’onglet de la feuille de calcul cible qui est la visualisation dans une infobulle, cliquez sur Masquer.

![Masquez une feuille de calcul.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/hide-vit-sheet.gif)

### Afficher une feuille de calcul Visualisation dans une infobulle

Pour afficher une feuille de calcul Visualisation dans une infobulle, dans l’onglet de la feuille de calcul source, cliquez sur Afficher toutes les feuilles.

![Affichez une feuille de calcul.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/show-vit-sheet.gif)

## Exemples de visualisation dans une infobulle

Lorsque vous créez une visualisation dans une infobulle, les utilisateurs doivent survoler un repère pour examiner les détails à la demande, dans le contexte de la vue d’origine. Une visualisation dans une infobulle est une image statique de données d’une autre vue qui est pertinente pour un repère dans la vue actuelle. Survolez le repère ou sélectionnez-le pour révéler les données d’une autre feuille (filtrée pour ce repère) dans son infobulle.

**Visionner une vidéo :** Pour voir d’autres exemples et concepts connexes, visionnez la présentation vidéo gratuite de 55 minutes [Visualisation dans une infobulle avancée](https://youtu.be/0V6PvROxv3s).  

Utilisez la visualisation dans une infobulle pour afficher :

- Des données à un autre niveau de détail
    
    ![Une visualisation dans une infobulle affiche une table lorsque vous survolez un repère dans un graphique à barres.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/ViT-basic.png)
- Des données différentes, mais pertinentes
    
    ![Une visualisation dans une infobulle affiche une graphique différent lorsque vous survolez un repère dans un graphique à barres.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/vit-contextfilter.png)
- La manière dont la valeur d’un repère évolue dans la durée
    
    ![Une visualisation dans une infobulle affiche un graphique en courbes lorsque vous survolez un repère dans un graphique à barres pour afficher l’évolution dans la durée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/vit-currentperiodtrendovertime.png)
- Plusieurs visualisations dans une infobulle
    
    ![Une visualisation dans une infobulle affiche un graphique en courbes et un graphique à barres lorsque vous survolez un repère dans un graphique à barres.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/vit-multipleviewsintooltip.png)
- Une légende pour la vue principale
    
    ![Une visualisation dans une infobulle affiche une légende pour la vue principale.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/vit-legend.png)

Lorsque vous affichez des vues associées dans des infobulles, vous pouvez aider votre public à interagir avec les données de manière plus approfondie, tout en maximisant l’espace disponible pour la vue actuelle.

## Conseils d’util isation et de configuration d’une visualisation dans une infobulle

- Vous pouvez utiliser des feuilles de calcul pour créer une visualisation dans une infobulle, mais vous ne pouvez pas utiliser des tableaux de bord ou des histoires pour créer une visualisation dans une infobulle.
- Une visualisation dans une infobulle est une image statique d’une vue cible, non une feuille interactive. Une visualisation dans une infobulle ne peut pas avoir sa propre visualisation dans une infobulle.
- Il vous faudra une visualisation de feuille de calcul _source_ et une visualisation de feuille de calcul _cible_ pour créer une visualisation dans une infobulle. Vous devrez créer une vue cible pour la rendre disponible dans l’éditeur d’infobulle.
- Utilisez un modèle d’appellation standard pour les feuilles cibles que vous comptez afficher dans les infobulles, par exemple l’infobulle : _Nom de la vue_. L’utilisation d’un modèle d’appellation standard vous aide à garder la trace des vues que vous utilisez dans les infobulles.
- Pour la vue cible, tenez compte de la taille des données de la vue et de l’apparence de la vue dans l’infobulle. Vous pourrez spécifier la taille de la visualisation dans l’infobulle lors de a configuration, mais vous devrez vérifier comment elle s’affiche et peut-être apporter des ajustements à la vue avant de la publier.
    
    Gardez à l’esprit que la vue cible s’affiche dans le contexte de la vue source. Garder la visualisation cible simple peut améliorer les performances et réduire la charge cognitive.
- Si vous cliquez sur Montrez-moi dans la feuille source et que cela modifie la structure de la vue, toutes les modifications apportées à l’infobulle, y compris les références de la visualisation dans une infobulle, seront réinitialisées. Vous devrez reconfigurer la visualisation dans une infobulle.
- Une feuille cible peut être référencée par une feuille source Visualisation dans une infobulle à la fois, parce que les filtres sont directement appliqués à la feuille référencée. Lorsqu’une feuille est déjà utilisée comme feuille cible dans une infobulle, elle cesse d’être disponible dans l’éditeur d’infobulle.
- Par défaut, une visualisation dans une infobulle est filtrée sur _Tous les champs_, ce qui prend en compte tous les champs de la vue (au niveau de détail le plus spécifique) lors de l’identification des enregistrements correspondants. Vous pouvez modifier le niveau de détail pour une visualisation dans une infobulle en définissant un filtre sur _Champs sélectionnés_, similaire au filtrage **Champs sélectionnés** dans les Actions de filtre. Pour plus d’informations connexes, consultez [Créer des actions de mise en surbrillance avancées](https://help.tableau.com/current/public/desktop/fr-ca/actions_highlight_advanced.htm).
    
    Le filtrage sur _Champs sélectionnés_ ne fonctionne pas sur plusieurs sources de données différentes. Si les vues source et cible utilisent des sources de données différentes, le filtrage sur _Tous les champs_ détecte automatiquement les champs en commun (s’ils partagent le même alias) et leur applique le filtre. Par contre, le filtrage sur _Champs sélectionnés_ ne fonctionnera pas.