---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 754c74b186621a0020f850a53eb0fed0d66c22b82a1a3706a2c6b9ba376485b4
title: Réaliser un rebranding de tableau de bord
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c67ac2805416699beae76467e6fb979f40d278bebe6d21953199dd48440f49e7
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Réaliser un rebranding de tableau de bord

Tableau Desktop intègre les meilleures pratiques de l’analytique visuelle dans ses paramètres de mise en forme par défaut afin que vos visualisations aient d’emblée belle allure.Vous pouvez par contre souhaiter modifier les paramètres de formatage d’un tableau de bord, par exemple pour les aligner avec la marque de votre organisation.

Cette rubrique vous guide tout au long du processus de modification de marque dans un tableau de bord pour une organisation fictive appelée Citywide Bike Share.Sa marque inclut les couleurs turquoise, orange et gris et la police Century Gothic.L’aspect général est clair et dégagé, et bien sûr, il est question de vélos.

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">Avant</th><th style="text-align: left;">Après</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/formatting_rebrand_before.png" alt="Une carte, des graphiques à barres et un graphique en courbes illustrant le comportement des clients du service de vélos en libre-service de Chicago."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/formatting_rebrand_after.png" alt="Une boîte de dialogue permettant de modifier les graduations principales et secondaires."></td></tr></tbody></table>

## Modifier les polices et la couleur de police de vos titres

Les polices et les couleurs constituent généralement un aspect important de la marque d’une organisation.La manière la plus rapide d’apporter une modification rapide à grande échelle à tous les titres de votre tableau de bord est de les modifier au niveau du classeur.Un classeur est le conteneur le plus grand possible pour les paramètres de formatage.

1. Cliquez sur Formater > Classeur.
2. Effectuez les modifications nécessaires sous Polices, dans le volet Formater le classeur.
    
    Nous avons modifié ici la police en Century Gothic et la couleur de la police en turquoise.Nous avons choisi de modifier chaque titre dans le classeur, mais vous pourriez également modifier l’aspect des titres individuels.
    
    ![Une carte avec nouvelle mise en forme, des graphiques à barres et un graphique en courbes illustrant le comportement des clients du service de vélos en libre-service de Chicago.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand1.png)
    
    Si la police que vous souhaitez utiliser n’existe pas dans Tableau par défaut, vous pouvez l’ajouter.Consultez [Utiliser des polices personnalisées](https://help.tableau.com/current/public/desktop/fr-fr/formatting_create_custom_fonts.htm) pour plus d’informations.

## Modifier la couleur des repères

Les repères représentent des données dans une vue.Dans ce scénario de modification de marque, les repères montrent les emplacements de partage de vélos.Modifier la couleur des repères est un autre moyen de communiquer la marque de votre organisation à votre public.Pour certains types de repères, vous pouvez également ajouter et formater des halos, qui forment un rond coloré autour d’un repère.

1. Accédez à une vue de votre tableau de bord et cliquez sur Accéder à la feuille depuis le menu de raccourci de la vue.
2. Dans la vue, cliquez sur Couleur dans la fiche Repères.
3. Effectuez votre nouvelle sélection de couleur.
    
    Nous avons ici modifié les repères dans la carte Chicago Ride Share pour utiliser du gris avec un halo turquoise :
    
    ![Une carte avec nouvelle mise en forme, des graphiques à barres et un graphique en courbes illustrant le comportement des clients du service de vélos en libre-service de Chicago.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand2.png)
4. Répétez les étapes ci-dessus pour chaque vue de votre tableau de bord.

Si une couleur que vous souhaitez utiliser n’est pas disponible, vous pouvez créer votre propre palette personnalisée.Consultez [Créer des palettes de couleurs personnalisées](https://help.tableau.com/current/public/desktop/fr-fr/formatting_create_custom_colors.htm) pour plus d’informations.Par exemple, nous avons modifié ici les couleurs dans le graphique à barres en créant une palette divergente personnalisée.

![Une carte avec nouvelle mise en forme, des graphiques à barres et un graphique en courbes illustrant le comportement des clients d’un service du vélos en libre-service de Chicago montrant la boîte de dialogue des couleurs divergentes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand3.png)

Maintenant, avec seulement quelques modifications des polices et des couleurs des repères, la modification de marque dans le tableau de bord commence déjà à prendre forme.

![Une carte avec nouvelle mise en forme, des graphiques à barres et un graphique en courbes illustrant le comportement des clients du service de vélos en libre-service de Chicago.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand4.png)

## Personnaliser vos infobulles

Les infobulles apparaissent lorsque vous passez la souris sur un repère.Elles apparaissent par défaut pour la plupart des vues et sont un excellent moyen de renforcer votre marque et de raconter une histoire plus intéressante.

Voici comment les infobulles de carte se présentaient par défaut :

![Une carte avec nouvelle mise en forme et une infobulle avec application d’un schéma de couleurs différent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand6.png)

1. Accédez à la feuille de calcul de la vue et cliquez sur Feuille de calcul > Infobulle.
2. Vérifiez que l’infobulle contient les détails que vous souhaitez afficher.Vous pouvez modifier les polices, l’ordre, les mots, l’alignement et la couleur.
    
    Dans ce scénario de modification de marque, nous avons réduit le nombre d’éléments affichés dans l’infobulle afin que les utilisateurs puissent voir plus facilement et plus rapidement ce qui les intéresse plus. Nous avons également reformulé certains éléments et ajouté la couleur orange comme couleur de contraste adaptée à la marque :
    
    ![Deux boîtes de dialogue de modification d’infobulle mises en forme différemment.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand5.png)
    
    Voici comment les infobulles de carte se présentent maintenant :
    
    ![Une carte avec nouvelle mise en forme et une infobulle avec application d’un schéma de couleurs différent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand7.png)

## Ajouter une image ou un logo

Vous pouvez également ajouter vos propres images pour intégrer la marque de votre organisation dans un classeur.Par exemple, vous pouvez importer un logo et l’utiliser en haut de votre tableau de bord plutôt que d’afficher le titre du tableau de bord par défaut.

Pour supprimer le titre et ajouter une image :

1. Dans le volet Tableau de bord, cessez d’afficher le titre du tableau de bord en désélectionnant la case à cocher Afficher le titre du tableau de bord dans le coin inférieur gauche.
    
    ![Volet Objets avec l’option Afficher le titre du tableau de bord désélectionnée.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand10.png)
2. Faites glisser l’objet Image vers la zone où vous souhaitez afficher votre logo.Il se peut que vous deviez également ajuster ou supprimer d’autres objets de tableau de bord.
    
    ![Faire glisser une image sur un tableau de bord.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand13.gif)  
    Cliquez sur l’image pour le rejouer.
    
    Voici notre classeur final rebaptisé :
    
    ![Une carte avec nouvelle mise en forme, des graphiques à barres et un graphique en courbes illustrant le comportement des clients du service de vélos en libre-service de Chicago.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/formatting_rebrand14.png)