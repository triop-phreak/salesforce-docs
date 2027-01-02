---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a212eb3c4a6dffeee53d6e2c433f0a292c4a54da5ff38d88273c603aedd913ee
title: "Démarrage rapide : Graphiques à puces"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c2f2c8c046e9efefe86d5461c18c5cc327b7c007c1e8784301402b9fce6c622
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un graphique à puces

Un graphique à puces est une variation d’un graphique à barres développé pour remplacer les jauges et les mètres des tableaux de bord. Le graphique à puces sert à comparer les performances d’une mesure principale à une ou plusieurs autres mesures. Il se compose d’une mesure formant les barres et d’une seconde mesure représentée comme une ligne de référence avec des bandes de distribution. Pour plus d’informations sur la création ou l’interprétation d’un graphique à puces, consultez [Graphiques à puces](https://www.tableau.com/fr-fr/chart/what-is-bullet-graph) sur le site Web de Tableau. Le graphique à puces ci-dessous montre une comparaison entre le tourisme récepteur et le tourisme émetteur.

Les blocs de création de base pour un graphique à puces sont les suivants :

- **Type de repère** : barre (ou automatique)
- **Étagère Colonnes** : première mesure
- **Étagère Lignes** : dimension
- **Détails** et **Ligne de référence avec bandes de distribution** : deuxième mesure

Suivez ces étapes pour créer un graphique à puces :

1. Connectez-vous à la source de données Indicateurs Mondiaux.
2. Accédez à une nouvelle feuille de calcul.
3. Dans le volet **Données**, dans le dossier **Development** (Développement), sélectionnez plusieurs champs Tourism Inbound (Tourisme récepteur) et Tourism Outbound (Tourisme émetteur). Maintenez la touche Maj enfoncée pour sélectionner plusieurs champs.
4. En haut à droite de la barre d’outils, sélectionnez Montre-moi.
5. Dans Montre-moi, sélectionnez **Graphique à puces**.
6. Cliquez à nouveau sur Montre-moi pour le fermer.
7. Depuis le volet **Données**, faites glisser Region vers l’étagère Lignes.
    
    Le graphique se met à jour et se présente ainsi :
    
    ![Une visualisation avec un graphique à puces représentant le tourisme entrant par zone géographique.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/bullet_graph2.png)

### Vérifiez votre travail ! Consultez les étapes 3 - 7 ci-dessous :

![Créer un graphique à puces dans Tableau.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/bullet_graph1.gif)

Remarque : dans Tableau 2020.2 et ultérieur, le volet Données n’affiche plus les dimensions et les mesures sous forme d’étiquettes. Les champs sont répertoriés par table ou dossier.

### Permuter les champs de ligne de référence

Vous serez parfois être amené à permuter les champs de ligne de référence. Par exemple, le tourisme récepteur s’affiche sous forme de bande de distribution de référence, et non pas sous forme de barre.

Pour permuter les deux mesures, cliquez sur l’axe avec le bouton droit de la souris (Contrôle+clic sur le Mac) et sélectionnez Permuter les champs de ligne de référence.

![Menu contextuel du graphique à puces avec mise en surbrillance de l’option Permuter les champs de ligne de référence](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/bulletgraph3_qs.png)

### Modifier la distribution

Avec le bouton droit de la souris (Contrôle+clic sur le Mac), cliquez sur l’axe dans la vue et sélectionnez Modifier une ligne de référence, puis sélectionnez l’une des lignes de référence à modifier.

![Boîte de dialogue Modifier la ligne, la bande ou la boîte de référence avec sélection de l’option de valeur de calcul pour montrer que des pourcentages de 60 et 80 % des ventes prévisionnelles moyennes sont définis.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/bulletgraph4_qs.png)