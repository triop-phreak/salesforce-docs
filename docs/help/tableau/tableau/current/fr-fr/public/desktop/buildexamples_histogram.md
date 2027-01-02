---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b724e00ac3f4bf899a6d9e913d148c8873cbd39fbc8f41e8c164b7fa71d2a8e
title: Créer un histogramme
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildexamples_histogram.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_histogram.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1697f37fd391e9871b329478ebe7554b38acb690411b197ac1cf42d6654c0ec7
description: Build a histogram to display the distribution of a continuous measure grouped into bins.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un histogramme

Un histogramme est un graphique qui affiche la forme d’une distribution. Un histogramme ressemble à un graphique à barres, mais il regroupe les valeurs en plages, ou classes.

Les blocs de création de base pour un histogramme sont les suivants :

- **Type de repère** : Automatique
- **Étagère Lignes** : Mesure continue (agrégée par Total ou Total distinct)
- **Étagère Colonnes**: Classe (continu ou discret)._**Remarque** : cette classe doit être créée à partir de la mesure continue sur l’étagère Lignes. Pour plus d’informations sur la manière de créer une classe à partir d’une mesure continue, consultez [Créer des classes à partir d’une mesure continue](https://help.tableau.com/current/public/desktop/fr-fr/calculations_bins.htm)._

Dans Tableau, vous pouvez créer un histogramme à l’aide de Montre-moi.

1. Connectez-vous à la source de données **Exemple - Hypermarché** (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser Quantité vers Colonnes.
3. Cliquez sur Montre-moi dans la barre d’outils, puis sélectionnez le type de graphique Histogramme. Le type de graphique Histogramme est disponible dans Montre-moi lorsque la vue contient une seule mesure et aucune dimension.
    
    ![Menu Montre-moi avec sélection d’un histogramme.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/histogram1.png)
    
    Trois événements se produisent lorsque vous cliquez sur l’icône d’histogramme dans Montre-moi :
    
    - La vue est modifiée et affiche des barres verticales avec un axe x discret (1 – 14) et un axe y continu (0 – 5000).
    - La mesure Quantité que vous avez placée sur l’étagère Colonnes et qui a été agrégée en tant que SUM est remplacée par une dimension Quantité (classe). (La couleur verte du champ dans l’étagère Colonnes indique que le champ est continu.)
    - La mesure Quantité est déplacée sur l’étagère Lignes et l’agrégation change de SUM en CNT (Count).
    
    ![Un histogramme affichant la distribution de la quantité.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/histogram3_10.0.png)

La mesure Quantité capture le nombre d’éléments dans un ordre particulier. L’histogramme montre qu’environ 4800 commandes contenaient deux éléments (la seconde barre), qu’environ 2400 commandes contenaient 4 éléments (la troisième barre) et ainsi de suite. La taille de la classe est 1,77, donc les barres ne s’alignent pas avec les graduations des axes. (Pour voir ou modifier la taille de la classe, dans le panneau Données, faites un clic droit sur la classe et sélectionnez Modifier....)

![La boîte de dialogue Modifier les classes affichant la taille de la classe](/tableau/current/fr-fr/public/desktop/fr-fr/Img/histogram_binsize.png)

Explorons cette vue plus avant et ajoutons Segment à Couleur pour voir si nous pouvons détecter une relation entre le segment de client (consommateur, entreprise, ou bureau à domicile) et la quantité d’articles par commande.

1. Faites glisser Segment vers Couleur.
    
    ![Un histogramme empilé affichant la distribution de la quantité par segment.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/histogram4_10.0.png)
    
    Les couleurs ne font pas apparaître une tendance claire. Affichons le pourcentage de chaque barre appartenant à chaque segment.
2. Maintenez la touche Ctrl enfoncée et faites glisser le champ CNT(Quantity) de l’étagère Lignes vers Étiquette.
    
    Maintenez la touche Ctrl enfoncée pour copier le champ vers le nouvel emplacement sans le supprimer de son emplacement actuel.
3. Cliquez avec le bouton droit de la souris (ou cliquez en appuyant sur la touche Ctrl sur un Mac) sur le champ CNT(Quantité) dans la fiche Repères et sélectionnez Calculs de table rapides > Pourcentage du total.
    
    À présent, chaque portion colorée de chaque barre affiche son pourcentage respectif par rapport à la quantité totale :
    
    ![Un histogramme empilé affichant la quantité totale par segment et par classe.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/histogram6_10.0.png)
    
    Nous souhaitons par contre que les pourcentages soient sur une base par barre.
4. Cliquez à nouveau avec le bouton droit de la souris sur le champ CNT(Quantité) dans la fiche Repères, puis sélectionnez Modifier un calcul de table.
5. Dans la boîte de dialogue Calcul de table, remplacez la valeur du champ Calculer avec par Cellule.
    
    ![Une fenêtre de calcul de table qui démontre le processus de calcul du pourcentage de la quantité totale.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/histogram7_10.0.png)

Nous disposons maintenant de la vue requise :

![Un histogramme empilé montrant la quantité totale par segment.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/histogram8_10.0.png)

Rien n’indique encore que les pourcentages par segment client affichent des tendances, par exemple le nombre d’éléments dans les augmentations d’une commande.