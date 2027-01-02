---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab43be95490c5da9edd8dae80c382ca5ac089544a65fb673d2042252f68652cd
title: Surlignage de la légende
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bee1a32be3ee4687ef138e1732e9696eb8795143424789ad352144598067316b
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Surlignage de la légende

Vous pouvez utiliser le surlignage de la légende pour concentrer l’attention de vos utilisateurs sur des repères spécifiques d’une vue. Lorsque vous activez le surlignage de la légende, les repères associés aux éléments de la légende sont surlignés, et les autres repères sont estompés.

Vous pouvez activer le surlignage unidirectionnel ![Une icône de surligneur.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/oneway_highlight_icon.png) ou réciproque![Icône de surlignage bidirectionnel, un stylo avec une ligne tracée en dessous.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/twoway_highlight_icon.png) pour surligner des repères dans la vue. L’icône en haut de la légende indique le mode que vous utilisez.

- Le surlignage unidirectionnel vous permet de surligner les repères en utilisant les valeurs dans la légende.
- Le surlignage réciproque vous permet de surligner les repères en utilisant la légende ou la vue. Il s’agit de la valeur par défaut. Lorsque vous surlignez des repères dans la vue, le membre correspondant dans la légende est également surligné.

Vous pouvez activer ou désactiver le surlignage pour le classeur ou la feuille depuis la barre d’outils. Cette action masque l’icône de surlignage sur la légende. Pour plus d’informations sur l’utilisation de l’option de surlignage dans la barre d’outils, voir [Bouton de surlignage de la barre d’outils](https://help.tableau.com/current/public/desktop/fr-fr/actions_highlight_toolbar.htm).

Dans cet exemple, les vues ci-dessous représentent la relation entre le nombre de commandes et le profit pour plusieurs produits. La vue de gauche utilise la fonctionnalité standard de légende des couleurs ; tous les repères sont colorés en fonction du mode d’expédition. La vue de droite utilise le surlignage de la légende pour signaler les produits expédiés en seconde classe.

<table><tbody><tr><td style="text-align: left;"><b>Légende des couleurs normale</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>Sélection de la légende des couleurs activée</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/legend_highlight3.png" alt="Légende des couleurs standard dans une visualisation avec tous les repères colorés en fonction de leur mode d’expédition."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/legend_highlight4.png" alt="La mise en surbrillance de la légende des couleurs est activée sur une légende d’une visualisation. Elle attire l’attention sur les produits livrés via une expédition de deuxième classe."></td></tr></tbody></table>

Vous pouvez facilement passer du mode normal au mode surlignage de la légende, et inversement, depuis le menu de la fiche de légende. Pour les légendes de couleurs, si la vue surlignée vous convient, vous pouvez affecter les couleurs de surlignage à la palette de couleurs. Les anciennes couleurs sont remplacées par les couleurs de surlignage.

## Activer le surlignage de la légende

1. Cliquez sur le bouton Surligner ![Une icône de surligneur.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/symbol_highlight.png) en haut de la légende.
    
    Si vous utilisez Tableau Desktop, vous pouvez également activer le surlignage de la légende en sélectionnant Surligner les éléments sélectionnés dans le menu de la fiche de légende.
    
    Cet exemple affiche le surlignage à l’aide de la légende des couleurs. Le surlignage de la légende des couleurs est activé par défaut.
    
    ![Icône de surligneur sur une légende des couleurs.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/highlight8.png)
2. Sélectionnez un élément dans la légende des couleurs.
    
    Une fois que le surlignage de légende est activé, vous pouvez rapidement vous concentrer sur des données spécifiques de la vue en sélectionnant différents éléments dans la légende des couleurs. Lorsque vous activez le surlignage de la légende, une action de surlignage est créée et peut être modifiée dans la boîte de dialogue Actions.

## Désactiver le surlignage de la légende

Cliquez sur le bouton Surligner ![Une icône de surligneur.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/symbol_highlight.png) en haut de la légende. Le surlignage devient unidirectionnel et vous pouvez utiliser la légende pour surligner les repères correspondants dans la vue.

### Surlignage de la légende dans Tableau Desktop

Si vous utilisez Tableau Desktop, vous pouvez également désactiver le surlignage de la légende en désélectionnant Surligner les éléments sélectionnés dans le menu de la fiche de légende. Lorsque le surlignage de légende est désactivé, l’action est supprimée de la boîte de dialogue Actions.

Si la vue sélectionnée vous convient et que vous souhaitez conserver la sélection d’un membre spécifique même lorsque le mode de sélection de légende est désactivé, vous pouvez affecter les couleurs de sélection à la palette de couleurs existante. La légende des couleurs d’origine est effacée et les couleurs de sélection deviennent la nouvelle palette de couleurs de la légende.

Pour affecter des couleurs de sélection à la palette de couleurs, sélectionnez Affecter des couleurs de sélection à la palette dans le menu de la fiche légende des couleurs.

![Menu contextuel avec option permettant d’attribuer des couleurs de surlignage à la palette.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/highlight6.png)