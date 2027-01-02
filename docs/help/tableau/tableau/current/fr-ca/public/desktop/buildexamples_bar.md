---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a425790ef21d7365213fdbd13547590dd6381ead2895d5dc553a84aba43efe5f
title: Créer un graphique à barres
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ec4c126bf3128dd6cb0c8fd9c8409da6d6b8597d5646667f5ca1b72470d8f19
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[Passer au contenu principal](#main-content)

# Créer un graphique à barres

Utilisez les graphiques à barres pour comparer des données entre catégories. Pour créer un graphique à barres, placez une dimension sur l’étagère Lignes et une mesure sur l’étagère Colonnes ou vice-versa.

Un graphique à barres utilise le type de repère Barre. Tableau sélectionne ce type de repère lorsque la vue de données correspond à l’un des deux agencements de champs affichés ci-dessous. Vous pouvez ajouter des champs à ces étagères. Pour plus d’informations sur le type de repère Barre, consultez [Repère Barre](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_marktypes.htm#BarMark).

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Crée des barres verticales</b></td><td><b>Crée des barres horizontales</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/dataview_examples_bar1a.png" alt="Mesure de catégorie sur l’étagère Colonnes et mesure de la somme des bénéfices sur l’étagère Lignes."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/dataview_examples_bar1b.png" alt="Mesure de la somme des bénéfices sur l’étagère Colonnes et mesure de catégorie sur l’étagère Lignes."></td></tr></tbody></table>

Pour créer un graphique à barres qui affiche le total des ventes sur une période de quatre ans, procédez comme suit :

**Remarque** : À la fin de la procédure, vous pouvez effectuer une étape supplémentaire pour afficher les totaux en haut des barres.

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger depuis la [Page d’exemple de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Order Date vers Colonnes et faites glisser la mesure Sales vers Lignes.

Notez que les données sont agrégées par année et que les en-têtes de colonne s’affichent. La mesure Sales est agrégée sous forme de somme et un axe est créé, tandis que les en-têtes de colonne se déplacent vers le bas de la vue. Tableau utilise le type de repère Ligne car vous avez ajouté la dimension de date.

![Un graphique en courbes affiche la tendance à la hausse des ventes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_1.png)

5. Sur la fiche **Repères**, sélectionnez Barre dans la liste déroulante.

![L’option déroulante du graphique à barres sur la fiche Repères.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_2.png)

La vue change sur un graphique à barres.

![Un graphique à barres affichant les chiffres de ventes annuels de 2011 à 2014.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_3.png)

Les repères (des barres, dans ce cas) sont verticaux, car l’axe l’est également. La longueur de chaque repère représente le total des ventes de l’année. Les chiffres que vous voyez ici peuvent ne pas correspondre aux chiffres qui s’affichent. Les exemples de données changent de temps à autre.

![Une infobulle affiche l’année et le total des ventes pour la barre sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_4.png)

11. Faites glisser la dimension Mode d’expédition vers Couleur sur la fiche **Repères**.

La vue montre la manière dont les différents modes d’expédition contribuent au cumul des ventes. Les ratios semblent cohérents d’une année sur l’autre.

![Un graphique à barres empilées qui affiche les ventes par mode d’expédition et par année.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_21.png)

14. Faites glisser la dimension Région vers Lignes et déposez-la à gauche de Ventes pour créer plusieurs axes représentant les ventes par région.

![Un graphique à barres empilées qui affiche les ventes par zone géographique et par année.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_22.png)

16. Pour afficher uniquement les données de la région Ouest, vous pouvez éliminer par filtrage les autres régions. Pour ce faire, faites à nouveau glisser la dimension Région, cette fois du volet Données vers l’étagère Filtres.

![Le volet Données, l’étagère Pages, l’étagère Filtres et la fiche Repères.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_23.png)

18. Dans la boîte de dialogue Filtre \[Région\], décochez les cases Central, Est et Sud, puis cliquez sur OK.

![Un graphique à barres empilées qui affiche les ventes par mode d’expédition et par année pour la zone géographique Ouest.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_25.png)

Cette vue vous informe sur vos données, par exemple la façon dont le mode d’expédition a changé dans l’ouest sur la période de quatre ans.

## Étape supplémentaire : ajouter des totaux aux barres empilées

Pour ajouter des totaux en haut des barres dans un graphique, il suffit de cliquer sur l’icône Afficher les étiquettes de repère dans la barre d’outils. Par contre, lorsque les barres sont décomposées par couleur ou par taille, chaque segment individuel devrait être étiqueté, plutôt que le total de la barre. En quelques étapes, vous pouvez ajouter une étiquette de total en haut de chaque barre même si les barres sont subdivisées. Dans la procédure suivante, vous ajouterez techniquement une ligne de référence. Mais en configurant cette « ligne », d’une certaine manière, vous allez obtenir les étiquettes souhaitées.

1. Dans le volet Analyse, déplacez une Ligne de référence vers la vue et déposez-la sur Cellule.
    
    ![Le volet Analyses affichant l’option pour ajouter une ligne de référence personnalisée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_26.png)
2. Dans la boîte de dialogue, une bande ou une boîte, définissez l’agrégation pour SUM(Sales) sur Somme, définissez Étiquette sur Valeur, puis définissez Ligne sous Mise en forme sur Aucune :
    
    ![Boîte de dialogue permettant de modifier la ligne, la bande ou la zone de référence d’un graphique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_27.png)
    
    Cliquez ensuite sur OK pour fermer la boîte de dialogue Modifier une ligne de référence, une bande ou une boîte.

Votre vue affiche désormais des totaux de devises en haut de chaque barre.

![Un graphique à barres empilées affiche les ventes dans la zone géographique Ouest par année.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_28.png)

Vous devrez peut-être ajuster la vue pour qu’elle se présente correctement. Si les barres sont trop étroites, les nombres sont tronqués. Pour résoudre ce problème, appuyez sur Ctrl + droit sur le clavier pour élargir les barres. Ou vous pouvez souhaiter centrer les totaux au-dessus des barres (par défaut, ceux-ci sont alignés à gauche), procédez comme suit :

6. Cliquez avec le bouton droit de la souris sur l’un des totaux du graphique à barres, puis sélectionnez Mettre en forme.
7. Dans la fenêtre Formater, dans la zone Étiquette de ligne de référence, ouvrez la commande Alignement et sélectionnez l’option de centrage pour l’alignement horizontal :
    
    ![Boîte de dialogue permettant de mettre en forme une ligne de référence et de définir un alignement personnalisé pour les étiquettes de ligne de référence.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bar_29.png)

## Autres ressources

[Création d’un graphique à barres groupé](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=fr-ca) : Article de la base de données avec des vidéos intégrées décrivant comment créer des graphiques à barres groupés, également connus sous le nom de graphiques à barres côte-à-côte.