---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c22f1fa240662ccff04bcb0689c698a2f6a802a105aada4942e67a18a81da3b
title: Mise en surbrillance de la légende
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae6fcb254449984dbfb99cb3471072f4f0c84c8f0a24bb506fec43afea252753
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Mise en surbrillance de la légende

Vous pouvez utiliser la mise en surbrillance de la légende pour concentrer l’attention de vos utilisateurs sur des repères spécifiques d’une vue. Lorsque vous activez la mise en surbrillance de la légende, les repères associés aux éléments de la légende sont mis en surbrillance, et les autres repères sont estompés.

Vous pouvez activer la mise en surbrillance unidirectionnelle ![Une icône de surligneur.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/oneway_highlight_icon.png) ou réciproque![Une icône de mise en surbrillance bidirectionnelle, un stylo et une ligne tracée en dessous.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/twoway_highlight_icon.png) pour mettre en surbrillance des repères dans la vue. L’icône en haut de la légende indique le mode que vous utilisez.

- La mise en surbrillance unidirectionnelle vous permet de mettre en surbrillance les repères en utilisant les valeurs dans la légende.
- La mise en surbrillance réciproque vous permet de mettre en surbrillance les repères en utilisant la légende ou la vue. Il s’agit de la valeur par défaut. Lorsque vous mettez en surbrillance des repères dans la vue, le membre correspondant dans la légende est également mis en surbrillance.

Vous pouvez activer ou désactiver la mise en surbrillance pour le classeur ou la feuille depuis la barre d’outils. Cette action masque l’icône de mise en surbrillance sur la légende. Pour plus d’informations sur l’utilisation de l’option de mise en surbrillance dans la barre d’outils, consultez [Bouton de mise en surbrillance de la barre d’outils](https://help.tableau.com/current/public/desktop/fr-ca/actions_highlight_toolbar.htm).

Dans cet exemple, les vues ci-dessous représentent la relation entre le nombre de commandes et le profit pour plusieurs produits. La vue de gauche utilise la fonctionnalité standard de légende des couleurs; tous les repères sont colorés en fonction du mode d’expédition. La vue de droite utilise la mise en surbrillance de la légende pour signaler les produits expédiés en seconde classe.

<table><tbody><tr><td style="text-align: left;"><b>Légende des couleurs normale</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>Mise en surbrillance de la légende des couleurs</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/legend_highlight3.png" alt="Légende des couleurs standard dans une visualisation avec tous les repères colorés en fonction de leur mode d’expédition."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/legend_highlight4.png" alt="La mise en surbrillance de la légende des couleurs est activée sur une légende dans une visualisation qui attire l’attention sur les produits expédiés au tarif secondaire."></td></tr></tbody></table>

Vous pouvez facilement passer du mode normal au mode mise en surbrillance de la légende, et inversement, depuis le menu de la fiche de légende. Pour les légendes de couleurs, si la vue mise en surbrillance vous convient, vous pouvez affecter les couleurs de mise en surbrillance à la palette de couleurs. Les anciennes couleurs sont remplacées par les couleurs de mise en surbrillance.

## Activer la mise en surbrillance de la légende

1. Cliquez sur le bouton Mettre en surbrillance ![Une icône de surligneur.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/symbol_highlight.png) en haut de la légende.
    
    Si vous utilisez Tableau Desktop, vous pouvez également activer la mise en surbrillance de la légende en sélectionnant Mettre en surbrillance les éléments sélectionnés dans le menu de la fiche de légende.
    
    Cet exemple affiche la mise en surbrillance à l’aide de la légende des couleurs. La mise en surbrillance de la légende des couleurs est activée par défaut.
    
    ![Icône de surligneur sur une légende des couleurs.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/highlight8.png)
2. Sélectionnez un élément dans la légende des couleurs.
    
    Une fois que la mise en surbrillance de légende est activée, vous pouvez rapidement vous concentrer sur des données spécifiques de la vue en sélectionnant différents éléments dans la légende des couleurs. Lorsque vous activez la mise en surbrillance de la légende, une action de mise en surbrillance est créée et peut être modifiée dans la boîte de dialogue Actions.

## Désactiver la mise en surbrillance de la légende

Cliquez sur le bouton Mettre en surbrillance ![Une icône de surligneur.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/symbol_highlight.png) en haut de la légende. La mise en surbrillance devient unidirectionnelle et vous pouvez utiliser la légende pour mettre en surbrillance les repères correspondants dans la vue.

### Mise en surbrillance de la légende dans Tableau Desktop

Si vous utilisez Tableau Desktop, vous pouvez également désactiver la mise en surbrillance de la légende en désélectionnant Mettre en surbrillance les éléments sélectionnés dans le menu de la fiche de légende. Lorsque la mise en surbrillance de la légende est désactivée, l’action est supprimée de la boîte de dialogue Actions.

Si la vue mise en surbrillance vous convient et que vous souhaitez conserver la mise en surbrillance d’un membre spécifique même lorsque le mode de mise en surbrillance de légende est désactivé, vous pouvez affecter les couleurs de mise en surbrillance à la palette de couleurs existante. La légende des couleurs d’origine est effacée et les couleurs de mise en surbrillance deviennent la nouvelle palette de couleurs de la légende.

Pour affecter des couleurs de mise en surbrillance à la palette de couleurs, sélectionnez Affecter des couleurs de mise en surbrillance à la palette dans le menu de la fiche légende des couleurs.

![Menu contextuel avec une option permettant d’affecter des couleurs de mise en surbrillance à la palette.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/highlight6.png)