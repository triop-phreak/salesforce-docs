---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5533a2081a9b38ac4944d74248b66379f3581b78ef6065cd874a8b0d9b628d7f
title: Meilleures pratiques pour la présentation d’histoires intéressantes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ad189ba8f7b2c8a85a142856aebe42194de6afa67bcfad0585438905d240cca
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour la présentation d’histoires intéressantes

Une histoire réussie basée sur des données donne vie à des données et des faits. Utilisez cet article pour des conseils sur les meilleures pratiques à utiliser avec le fonction de plans de reportage de Tableau.

## Quel est l’objectif de votre histoire ?

Avant de commencer à créer votre histoire, prenez le temps de réfléchir à l’objectif de votre histoire et à l’expérience que vous voulez proposer à vos observateurs. S’agit-il d’un appel à action, d’une simple narration ou de la présentation d’un cas ?

Si vous présentez un cas, décidez si vous souhaitez présenter des points de données conduisant à une conclusion finale, ou commencer par une conclusion puis afficher les points de données sous-jacents. La dernière approche fonctionne bien pour un public débordé.

Enfin, commencer par esquisser votre histoire sur une feuille de papier ou un tableau blanc peut vous aider à identifier rapidement les problèmes de votre séquence.

## Sept types d’histoires basées sur des données

Lorsque vous utilisez la fonctionnalité d’histoire, vous créez une séquence de points. Chaque point peut contenir une vue, un tableau de bord, ou même simplement du texte. Certaines histoires présentent la même vue tout au long de l’histoire, avec des annotations textuelles et différents filtres appliqués à différents points pour prendre en charge la trame narrative.

Le tableau suivant décrit sept approches différentes possibles d’histoires basées sur des données et fournit un exemple pour chacune. Chaque type d’histoire basée sur des données est également illustré dans [Classeur d’exemples d’histoires basées sur des données](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes) dans Tableau Public. Une seule histoire peut également utiliser plus d’une approche. Consultez [Exemple - Une histoire qui étudie une tendance](https://help.tableau.com/current/pro/desktop/fr-fr/story_example.htm).

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>Type d’histoire basée sur des données</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Description</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/story_best_practices_changeovertime.png" alt="Un type d’histoire basée sur les données qui change au fil du temps."></p><p style="text-align: center;">Changement dans la durée</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Action</b>&nbsp;: Utilise une chronologie pour illustrer une tendance.</p><p><b>Discussions suscitées</b>&nbsp;: Pourquoi cela s’est-il produit, et pourquoi la situation se répète-t-elle&nbsp;? Que pouvons-nous faire pour éviter ou faire que cela arrive&nbsp;?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/story_best_practices_drilldown.png" alt="Un type d’histoire de données avec possibilité de descendre dans la hiérarchie."></p><p style="text-align: center;">Descendre dans la hiérarchie</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Action</b>&nbsp;: Définit le contexte afin que votre public comprenne mieux ce qui se passe dans une catégorie spécifique.</p><p><b>Discussions suscitées</b>&nbsp;: Qu’est-ce qui fait la spécificité de cette personne, de cet endroit ou de cette chose&nbsp;? Quelles sont les performances respectives de cette personne, de ce lieu ou de cette chose&nbsp;?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/story_best_practices_zoomout.png" alt="Un type d’histoire de données avec zoom arrière."></p><p style="text-align: center;">Zoom arrière</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Action</b>&nbsp;: Décrit comment un point important pour votre public se situe par rapport au tableau d’ensemble.</p><p><b>Discussions suscitées</b>&nbsp;:Comment un point qui vous tient à cœur se situe-t-il par rapport au tableau d’ensemble&nbsp;? Quel effet un domaine a-t-il sur l’ensemble&nbsp;?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/story_best_practices_contrast.png" alt="Une histoire basée sur les données qui montre le contraste entre deux sujets."></p><p style="text-align: center;">Contraste</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Action</b>&nbsp;:Montre les différences entre deux sujets ou plus.</p><p><b>Discussions suscitées</b>&nbsp;: Pourquoi ces éléments sont-ils différents&nbsp;? Comment faire pour que les performances de A soient égales à celles de B&nbsp;? Sur quel domaine porter notre attention et quel domaine fonctionne bien&nbsp;?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/story_best_practices_intersections.png" alt="Un type d’histoire de données d’intersections."></p><p style="text-align: center;">Intersections</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Action</b>&nbsp;: Met en évidence les évolutions importantes lorsqu’une catégorie l’emporte sur une autre.</p><p><b>Discussions suscitées</b>&nbsp;: Quelle est la cause de ces évolutions&nbsp;? Ces évolutions sont-elles favorables ou défavorables&nbsp;? Comment ces évolutions affectent-elles d’autres aspects de notre plan&nbsp;?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/story_best_practices_factors.png" alt="Un type d’histoire de données de facteurs."></p><p style="text-align: center;">Facteurs</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Action</b>&nbsp;: Explique un sujet en le divisant en types ou en catégories.</p><p><b>Discussions suscitées</b>&nbsp;: Existe-t-il une catégorie sur laquelle nous devrions nous concentrer&nbsp;? Dans quelle mesure ces éléments affectent-ils les métriques qui nous intéressent&nbsp;?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/story_best_practices_outliers.png" alt="Un type d’histoire de données de données atypiques."></p><p style="text-align: center;">Données atypiques</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>Action</b>&nbsp;: Montre les anomalies ou les situations exceptionnelles.</p><p><b>Discussions suscitées</b>&nbsp;: Pourquoi cet élément est-il différent&nbsp;?</p></td></tr></tbody></table>

## Garder les choses simples

Une erreur courante consiste à s’efforcer de faire entrer un nombre excessif de vues et de tableaux de bord dans une seule histoire. Le résultat : trop de points à absorber pour vos observateurs.

La clarté de chaque plan du reportage est également importante. Prenez le temps de réfléchir et envisagez votre histoire du point de vue de quelqu’un qui ne l’a jamais vue. Chaque élément devrait remplir une fonction. Si les légendes, les titres ou les lignes de grille ne sont pas nécessaires, ne les gardez pas.

<table class="table--plain"><tbody><tr><th style="text-align: center;">Avant</th><th style="text-align: center;">Après</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/story_best_practices_declutter_before.png" alt="Une histoire de données encombrée."></td><td><img src="https://help.tableau.com/current/pro/desktop/fr-fr/Img/story_best_practices_declutter_after.png" alt="Une histoire de données épurée."></td></tr></tbody></table>

## Utiliser l’option « Ajuster à » dans vos tableaux de bord

Les tableaux de bord sont souvent utilisés dans les histoires Tableau. Pour les tableaux de bord que vous souhaitez inclure dans votre histoire, utilisez l’option Ajuster à sous Taille dans le volet Tableau de bord. Elle permet de redimensionner votre tableau de bord afin que sa taille soit adaptée à l’histoire que vous créez.

![Un menu déroulant qui répertorie les tailles fixes pour l’affichage de votre tableau de bord.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/story_fit_to_story.png)

## Prévoir des temps de chargement plus rapides

L’histoire la plus réussie aura peu d’impact si elle met trop de temps à se charger après sa publication. Les utilisateurs sont frustrés de devoir patienter.

Le filtrage est souvent responsable de la lenteur du chargement. Bien que les filtres soient efficaces pour réduire la quantité de données analysées, ils ont également un impact sur les performances des requêtes. Par exemple, les filtres Exclure ont tendance à être plus lents que les filtres Conserver uniquement. En effet, les filtres Exclure chargent toutes les données d’une dimension au lieu de se limiter à celles que vous souhaitez conserver. Connaître l’[Ordre des opérations Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/order_of_operations.htm) peut également vous aider à réduire le temps de chargement.

Certaines des principales décisions de performances que vous prenez en tant qu’auteur commencent avant même la création de votre première vue ou histoire, au stade de la préparation des données. Prenez un moment pour vous familiariser avec les données sur lesquelles vous travaillez. Consultez [Connaître vos données au niveau de la base de données](https://help.tableau.com/current/pro/desktop/fr-fr/perf_data.htm) et [Tester vos données et utiliser des extraits](https://help.tableau.com/current/pro/desktop/fr-fr/perf_extracts.htm) dans l’aide en ligne de Tableau Desktop pour savoir que rechercher et découvrir des manières intelligentes d’utiliser vos données.