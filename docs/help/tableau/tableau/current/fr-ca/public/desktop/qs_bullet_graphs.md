---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d05e6f447b6d0fd02e38ebd17436ef0693eacbc706ade060eb9e276d1ce192a
title: "Démarrage rapide : Graphiques à puces"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b8417142fd89878d2d5e9410a2eb89cb3d4e294163a9a3796b6cefe896e4388
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un graphique à puces

Un graphique à puces est une variation d’un graphique à barres développé pour remplacer les jauges et les mètres des tableaux de bord. Le graphique à puces sert à comparer les performances d’une mesure principale à une ou plusieurs autres mesures. Il se compose d’une mesure formant les barres et d’une seconde mesure représentée comme une ligne de référence avec des bandes de distribution. Pour plus d’informations sur la façon de construire ou de lire un graphique à puces, voir [Graphiques à puces](https://www.tableau.com/fr-ca/chart/what-is-bullet-graph) sur le site Web de Tableau. Le graphique à puces ci-dessous montre une comparaison entre le tourisme entrant et le tourisme sortant.

Voici les blocs de création de base pour un graphique à puces :

- **Type de repère** : Barre (ou automatique)
- **Étagère Colonnes** : Première mesure
- **Étagère Lignes** : Dimension
- **Détail** et **ligne de référence avec bandes de distribution** : Deuxième mesure

Suivez ces étapes pour créer ou modifier un graphique à puces :

1. Connectez-vous à la source de données Indicateurs Mondiaux.
2. Accédez à une nouvelle feuille de calcul.
3. Dans le volet **Données**, sous le dossier **Développement**, sélectionnez les champs Tourisme entrant et Tourisme sortant (en maintenant la touche Maj enfoncée pour sélectionner plusieurs champs).
4. En haut à droite de la barre d’outils, sélectionnez Montrez-moi.
5. Dans Montrez-moi, sélectionnez **Graphique à puces**.
6. Cliquez à nouveau sur Montrez-moi pour le fermer.
7. Depuis le volet **Données**, faites glisser Region vers l’étagère Lignes.
    
    Le graphique se met à jour et se présente ainsi :
    
    ![Une visualisation avec un graphique à puces représentant le tourisme entrant par zone géographique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bullet_graph2.png)

### Vérifiez votre travail! Consultez les étapes 3 - 7 ci-dessous :

![Créez un graphique à puces dans Tableau.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bullet_graph1.gif)

Remarque : dans Tableau 2020.2 et ultérieur, le volet Données n’affiche plus les dimensions et les mesures sous forme d’étiquettes. Les champs sont répertoriés par table ou dossier.

### Permuter les champs de ligne de référence

Vous serez parfois être amené à permuter les champs de ligne de référence. Par exemple, le tourisme entrant est affiché en tant que distribution de référence et non pas sous forme de barrre.

Pour permuter les deux mesures, cliquez sur l’axe avec le bouton droit de la souris (Contrôle+clic sur le Mac) et sélectionnez Permuter les champs de ligne de référence.

![Menu contextuel du graphique à puces avec l’option Permuter les champs de ligne de référence en surbrillance](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bulletgraph3_qs.png)

### Modifier la distribution

Avec le bouton droit de la souris (Contrôle+clic sur le Mac), cliquez sur l’axe dans la vue et sélectionnez Modifier une ligne de référence, puis sélectionnez l’une des lignes de référence à modifier.

![Boîte de dialogue Modifier la ligne, la bande ou la zone de référence avec l’option de valeur de calcul sélectionnée pour montrer que des pourcentages de 60 et 80 % sont définis pour la moyenne des ventes prévues.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/bulletgraph4_qs.png)