---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6232cb75bf4b3ad6fefd8a241f412b7b35e4eaf7950b96b3dd91cef128f304d4
title: Plages de couleurs dynamiques
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/Dynamic_Color_Ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/Dynamic_Color_Ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 331830db3f87665590844c2139a002d17d7e4b28b5346b51e5d5217ba7fd0e4a
description: Avec les plages de couleurs dynamiques, vous pouvez lier des plages de couleurs à la valeur d’un paramètre, ce qui vous permet de visualiser plus efficacement les tendances des données
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Plages de couleurs dynamiques

Avec les plages de couleurs dynamiques, vous pouvez lier des plages de couleurs à la valeur d’un paramètre, ce qui vous permet de visualiser plus efficacement les tendances des données. En utilisant des actions de paramètres, vous pouvez mettre à jour dynamiquement les plages de couleurs en fonction de sélections ou de survols de repères, et vous pouvez lier les points de début, centre et fin de la plage de couleurs à un paramètre. Cela vous permet non seulement de personnaliser l’affichage, mais aussi d’ignorer les données atypiques qui pourraient fausser la palette de couleurs. Vous pouvez également synchroniser les valeurs de plage entre les visualisations d’un tableau de bord, ce qui accélère l’obtention d’insights.

## Utiliser les types de champs et de palettes de couleurs pris en charge

Vous pouvez utiliser une plage de couleurs dynamique avec des champs continus, généralement des mesures, que vous pouvez appliquer à des palettes de couleurs quantitatives dans Tableau, y compris des palettes de couleurs séquentielles et divergentes.

### Palettes de couleurs séquentielles

En règle générale, une palette séquentielle n’affiche qu’une seule couleur, qui varie en intensité. Vous devez spécifier au moins les deux couleurs d’extrémité dans la plage de couleurs séquentielle.  
  
![Une option de palette de couleurs séquentielles orange.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dcr_sequential.png)

### Palettes de couleurs divergentes

Une palette divergente se présente comme deux palettes séquentielles qui partagent une couleur au milieu mais ont des extrêmes différents. Ce type de palette affiche deux plages de valeurs en utilisant l’intensité de la couleur (degré de foncé ou clair) pour spécifier la magnitude du nombre et la couleur réelle (orange ou bleu) et indiquer la plage dont le nombre est issu. Les palettes divergentes sont plus souvent utilisées pour montrer la différence entre des nombres positifs et négatifs.  
  
![Une option de palette de couleurs divergentes rouge et bleu dans Tableau.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dcr_divergeng.png)

## Configurer une plage de couleurs dynamique basée sur une sélection de repères

Depuis Tableau 25.3, vous pouvez mettre automatiquement à jour l’axe dynamique ou les plages de couleurs en fonction des repères sélectionnés. Vous n’aurez ainsi plus besoin de workflows séparés pour les paramètres et les actions de paramètres.

Pour configurer les points de début, intermédiaire ou de fin de votre plage de couleurs :

1. Sur la fiche Repères, sélectionnez Couleur, puis choisissez Modifier les couleurs….
2. Dans le menu déroulant du point de plage souhaité (début, milieu ou fin), sélectionnez Mise à jour sur interaction.
3. Revenez à votre visualisation et cliquez sur un repère pour définir la valeur correspondante pour le point de plage choisi.

Répétez ce processus pour tous les autres points de plage que vous souhaitez mettre à jour de manière dynamique.  
  
![Boîte de dialogue Modifier les couleurs avec la possibilité de définir le début, le milieu et la fin pour mettre à jour l’interaction.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dynamic_color_selection.png)

## Configurer une plage de couleurs dynamique avec un paramètre existant

Vous pouvez également configurer une plage de couleurs dynamique sur n’importe quel champ quantitatif continu utilisé dans un paramètre existant.

1. Une fois votre paramètre configuré, sélectionnez Couleurs dans la fiche Repères.
2. Sélectionnez Modifier les couleurs…
3. Dans la boîte de dialogue Modifier les couleurs, développez la liste déroulante à côté du point de départ et du point de fin. Vous pouvez choisir Automatique ou Personnalisé, ou utiliser un paramètre pour définir la plage de couleurs à mettre à jour de manière dynamique avec des actions de paramètres.  
      
    ![Configurer une plage de couleurs dynamique à l’aide de la boîte de dialogue Modifier les couleurs.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dcr_edit_colors.png)

## Associer une plage de couleurs dynamique à une action de paramètre

Vous pouvez saisir n’importe quelle valeur souhaitée dans une commande de paramètre pour garantir un contraste des couleurs plus efficace. Pour une solution plus interactive, vous pouvez configurer le paramètre de manière à lier le point de la plage de couleurs à une action de paramètre.

1. Pour ce faire, [créez une action de paramètre](https://help.tableau.com/current/pro/desktop/fr-fr/actions_parameters.htm#Create) avec ces propriétés :
2. Définissez la Feuille source sur la feuille de calcul ou sur une feuille d’un tableau de bord.
3. Définissez le Paramètre cible sur le paramètre que vous souhaitez lier à la plage de couleurs dynamique.
4. Définissez le Champ source sur une mesure continue utilisée pour encoder la couleur.
5. Définissez l’Agrégation:
    
    - Utilisez le paramètre Minimum ou Premier quartile pour le début de la plage de couleurs.
    - Utilisez Maximum ou Troisième quartile pour la fin de la plage de couleurs.
6. Assurez-vous que l’option La suppression de la sélection va est définie sur Conserver la valeur actuelle. De cette manière, les modifications apportées à votre palette de couleurs persisteront entre les interactions.  
      
    ![Boîte de dialogue Ajouter une action de paramètre avec une plage de couleurs dynamique définie sur un champ continu.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/dcr_parameteraction.png)

Avec cette action de paramètre, votre plage de couleurs est mise à jour de manière dynamique à mesure que vous interagissez avec les repères sur la visualisation.

## Comprendre les limitations et les cas extrêmes

Les plages de couleurs dynamiques ne sont pas mises à jour au sein des [Histoires](https://help.tableau.com/current/pro/desktop/fr-fr/stories.htm).

Si vous supprimez le paramètre utilisé pour la plage de couleurs dynamique, la valeur de plage sera définie sur la valeur de paramètre la plus récente. La prochaine fois que vous modifierez la couleur, vous recevrez un message vous invitant à choisir un nouveau paramètre pour la plage de couleurs dynamique.