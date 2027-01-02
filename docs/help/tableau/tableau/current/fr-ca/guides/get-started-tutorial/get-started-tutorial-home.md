---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0931e66bb286b8782c35a1b1c560d725a80754c2d3d82eed24f2a93040f9a17
title: "Tutoriel : Premiers pas avec Tableau Desktop"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/get-started-tutorial/get-started-tutorial-home.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-home.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae0f391b330298ff5ff43b4b1aeb4b5f02173e30494b7bc0c950ae3b4c53d6cb
description: Overview of the Get Started with Tableau Desktop tutorial and its story.
---
[Passer au contenu principal](#main-content)

# Tutoriel : Premiers pas avec Tableau Desktop

##### Apprenez à vous connecter à des données, à créer des visualisations de données, à présenter vos conclusions et à partager vos découvertes avec d’autres personnes.

Ce tutoriel vous fera découvrir les caractéristiques et fonctionnalités de Tableau Desktop. Au fur et à mesure que vous avancerez dans ce tutoriel, vous créerez plusieurs vues dans un classeur Tableau. Les étapes que vous suivrez et le classeur sur lequel vous allez travailler sont basés sur l’histoire d’un employé travaillant au siège social d’une grande chaîne de magasins. L’histoire se déploie à mesure que vous avancez en posant des questions sur votre activité et ses performances.

Vous apprendrez comment connecter des données dans Tableau Desktop; créer, présenter et partager certaines vues utiles ; et appliquer des fonctionnalités clé en même temps. Comptez entre une et trois heures pour terminer les étapes.

## Scénario...

Supposez que vous travaillez pour une grande chaîne de magasins. Votre responsable vient de recevoir le rapport de ventes trimestriel et a remarqué que les ventes semblent meilleures pour certains produits que pour d’autres, et que le profit est inférieur à ses attentes. Votre dirigeante est intéressée par les résultats financiers : Votre travail consiste à superviser les ventes globales et la rentabilité pour voir si vous pouvez comprendre ce qui entraîne ces chiffres.

Elle vous a également demandé d’identifier les zones à améliorer et de présenter les résultats de vos recherches à l’équipe. L’équipe peut explorer vos résultats et déterminer des mesures pour améliorer les ventes et la rentabilité des gammes de produits de la société.

Vous utiliserez Tableau Desktop pour créer une vue simple de vos données de produit, mapper les ventes de produit et la rentabilité par région, créer un tableau de bord des résultats de vos recherches, puis créer une présentation. Ensuite, vous partagerez les résultats de vos recherches sur le Web pour que les membres de l’équipe à distance puissent les consulter.

Développez les sections **En savoir plus** pour l’arrière-plan et les exemples. Faites un essai :

En savoir plus : Connexion aux données

La première fois, suivez la source de données Exemple - Hypermarché. (Nous vous montrerons comment.) Après avoir compris la fonctionnalité principale dans Tableau Desktop, essayez ces étapes dans vos propres données.

Si vous devez télécharger l’ensemble de données Hypermarché, vous pouvez y accéder depuis la page [Exemple de données de Tableau Public](https://public.tableau.com/app/learn/sample-data) .

<table class="table-list"><thead><tr><th><h2 is="heading-item" :level="2" id="étapes">Étapes</h2></th><th></th></tr></thead><tbody><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-connect.htm" class="xref">Étape&nbsp;1&nbsp;: Vous connecter à vos données</a></h5><div class="mobile-hide">Familiarisez-vous avec la page d’accueil et la connexion à vos données.</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-connect.htm" class="link">ACCÉDEZ À L’ÉTAPE</a></p></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-drag.htm" class="xref">Étape&nbsp;2&nbsp;: Glisser-déplacer des données pour un premier aperçu</a></h5><div class="mobile-hide">Découvrez l’espace de travail Tableau, apprenez le langage de Tableau et lancez-vous dans l’analyse de vos données.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-drag.htm" class="link">ACCÉDEZ À L’ÉTAPE</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-focus.htm" class="xref">Étape 3&nbsp;: Centrer vos résultats</a></h5><div class="mobile-hide">Posez des questions plus approfondies et utilisez des outils supplémentaires pour affiner vos vues et analyser vos données.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-focus.htm" class="link">ACCÉDEZ À L’ÉTAPE</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-explore.htm" class="xref">Étape 4&nbsp;: Explorer vos données géographiquement</a></h5><div class="mobile-hide">Apprenez à tracer vos données sur une carte pour voir si vous pouvez identifier des tendances.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-explore.htm" class="link">ACCÉDEZ À L’ÉTAPE</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-drilldown.htm" class="xref">Étape 5&nbsp;: Explorer en détail</a></h5><div class="mobile-hide">Explorez vos données en détail et apprenez à créer un filtre N maximum.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-drilldown.htm" class="link">ACCÉDEZ À L’ÉTAPE</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-build.htm" class="xref">Étape&nbsp;6&nbsp;: Créer un tableau de bord présentant vos connaissances</a></h5><div class="mobile-hide">Apprenez à créer et formater un tableau de bord pour afficher les visualisations que vous avez créées.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-build.htm" class="link">ACCÉDEZ À L’ÉTAPE</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-story.htm" class="xref">Étape 7&nbsp;: Créer une histoire à présenter</a></h5><div class="mobile-hide">Apprenez à créer et formater une histoire pour présenter vos conclusions.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-story.htm" class="link">ACCÉDEZ À L’ÉTAPE</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-share.htm" class="xref">Étape 8&nbsp;: Partager vos conclusions</a></h5><div class="mobile-hide">Partagez vos conclusions sur Tableau Server ou Tableau Cloud votre organisation, ou partagez-les publiquement sur Tableau Public.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-share.htm" class="link">ACCÉDEZ À L’ÉTAPE</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-next.htm" class="xref">Bibliothèque d’apprentissage</a></h5><div class="mobile-hide">Maintenant que vous devenu un expert en données, approfondissez vos connaissances avec ces ressources supplémentaires.</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/fr-ca/get-started-tutorial-next.htm" class="link">ACCÉDER À LA BIBLIOTHÈQUE</a></p></td></tr></tbody></table>