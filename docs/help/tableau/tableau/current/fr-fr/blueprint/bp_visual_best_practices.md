---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22d8fe7943a7ea9267e9e4689434369ddab7cab12663a4f3b729be05164152ee
title: Meilleures pratiques de l’analytique visuelle
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_visual_best_practices.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e9ce532928099e507194acec76d3d9c57dfabc8fc3a64a0c9f5a1f7b35288f8
description: Blueprint visual best practices for chart choice, layout, color, titles, and tooltips that drive action.
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques de l’analytique visuelle

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Les meilleures pratiques de l'analytique visuelle sont essentielles pour développer des visualisations informatives qui incitent votre audience à agir. Un tableau de bord atteint son but si son public peut facilement l'utiliser pour trouver des réponses à ses questions. Même un tableau de bord visuellement attrayant avec une source de données pertinente peut se révéler inutile si votre audience n'est pas en mesure de l'utiliser pour faire des découvertes.

Vous devez adopter le point de vue d'un analyste, mais aussi d'un designer et d'un utilisateur final. Les tableaux de bord doivent comporter des éléments interactifs faciles à trouver et prévisibles, adopter une disposition pertinente et logique, et utiliser un design simple qui facilite la prise de décisions complexes. Il est important de présupposer que les utilisateurs sauront automatiquement comment procéder pour communiquer clairement et efficacement avec les données. Voici des liens vers quelques livres blancs, que vous pouvez partager sur votre Intranet de facilitation :

- [Guide de l’analyse visuelle](https://www.tableau.com/fr-fr/learn/whitepapers/tableau-visual-guidebook)
- [Quel est le diagramme ou le graphique le plus adapté pour vous ?](https://www.tableau.com/fr-fr/learn/whitepapers/which-chart-or-graph-is-right-for-you)
- [5 conseils pour rendre vos visualisations de données plus efficaces](https://www.tableau.com/fr-fr/learn/whitepapers/good-enough-great-quick-guide-better-data-visualizations)
- [L’art de concevoir des classeurs efficaces](https://www.tableau.com/fr-fr/learn/whitepapers/designing-efficient-workbooks)

Vous trouverez dans les annexes une liste d'ouvrages de référence sur la visualisation de données. Vous pouvez ajouter ces livres blancs et ces ouvrages aux ressources de votre communauté analytique pour faciliter la compréhension et le développement en interne des meilleures pratiques de l'analyse visuelle.

## Public

Les meilleures visualisations répondent à un objectif clair et ont un impact sur le public qu’elles visent. Il est important de comprendre ce que vous essayez de communiquer, et à qui vous essayez de le communiquer. Votre public connaît-il bien le sujet ou est-il novice en la matière ? De quel type de repères a-t-il besoin ? Il peut être utile de réfléchir à ces questions avant la conception, pour que votre tableau de bord soit réussi. Par exemple, pour un public composé de dirigeants, vous présenterez plutôt des données agrégées et des indicateurs récapitulatifs plutôt que des transactions au niveau des lignes.

## Contexte

N'oubliez pas d'inclure du contexte dans vos vues. Les titres, les légendes, les unités ou les commentaires permettent de mieux comprendre les données présentées. Utilisez toujours vos données et vos éléments visuels pour raconter une histoire. Vous devez comprendre qu'une histoire efficace ne repose pas uniquement sur des données, aussi :

- Faites attention à votre esthétique et sachez que ce qui est efficace est souvent affectif. En d’autres termes, une vision efficace peut créer une réponse émotionnelle et une véritable communication avec votre public.
- Veillez à ce que vos vues soient cohérentes dans leur style et agréables à regarder. Vos vues sont représentatives de qui vous êtes et de ce qui vous tient à cœur.
- Utilisez des éléments interactifs qui permettent aux utilisateurs de manipuler les données et de les interroger pour obtenir les réponses qui les intéressent. Cela leur permettra d'avoir davantage confiance en vos données.
- Rendez vos vues vivantes et mémorables. Faites attention à la structure et au contexte.

## Choix du graphique

Le [choix du graphique](https://www.tableau.com/fr-fr/learn/whitepapers/which-chart-or-graph-is-right-for-you) dépend de la question à laquelle vous cherchez à répondre ou de l’insight spécifique que vous cherchez à communiquer. Chaque choix implique un compromis, et les différents graphiques ont tous leurs avantages et inconvénients. Vous devez toujours vous demander si le type de graphique choisi est le plus apte à transmettre votre message et s’il sera facile à comprendre par votre public. Le tableau ci-dessous présente les types de graphiques dans l’outil Montre-moi et les situations dans lesquelles les utiliser. Vous pouvez publier ces informations sur votre Intranet de facilitation pour former les nouveaux utilisateurs.

<table class="table--plain"><thead><tr><th><p>Graphique</p></th><th><p>Description</p></th></tr></thead><tbody><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique en courbe avec trois lignes."></p></td><td><p><b>Courbes</b>&nbsp;: afficher les tendances des données sur une période définie.</p><p>Exemples de sujet&nbsp;: évolution du prix des actions sur une période de cinq ans, vues de pages Web sur un mois, croissance des revenus par trimestre.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_1.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique à barres avec quatre barres."></p></td><td><p><b>Barres</b>&nbsp;: comparer des données par catégories.</p><p>Exemples de sujet&nbsp;: volume de chemises par taille, trafic Web par site d'origine, pourcentage de dépenses par service.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_2.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte de densité avec des carrés verts et orange de différentes tailles."></p></td><td><p><b>Carte de chaleur</b>&nbsp;: montrer la relation entre deux facteurs.</p><p>Exemples de sujet&nbsp;: analyse de segmentation du marché cible, adoption d'un produit dans différentes régions, clients potentiels par commercial.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_3.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte de densité avec trois lignes et deux colonnes."></p></td><td><p><b>Table de surlignage</b>&nbsp;: donner des informations détaillées sur les cartes de chaleur.</p><p>Exemples de sujet&nbsp;: pourcentage d'un marché pour différents segments, chiffres des ventes pour une région particulière, population des villes sur différentes années.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_4.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte de densité avec des rectangles bleus et rouges de différentes tailles."></p></td><td><p><b>Arborescence</b>&nbsp;: afficher des données hiérarchiques de manière proportionnelle.</p><p>Exemples de sujet&nbsp;: utilisation de l'espace de stockage sur plusieurs ordinateurs, gestion de dossiers de support technique selon leur nombre et leur priorité, comparaison de budgets par année glissante.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_5.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une grille avec des rectangles rouges et orange de différentes tailles."></p></td><td><p><b>Diagramme de Gantt</b>&nbsp;: représenter la durée dans le temps.</p><p>Exemples de sujet&nbsp;: délai d'un projet, durée d'utilisation d'une machine ou disponibilité des joueurs d'une équipe.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_6.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique à barres avec 3&nbsp;barres."></p></td><td><p><b>Graphique à puces</b>&nbsp;: évaluer les performances d’une métrique par rapport à un objectif.</p><p>Exemples de sujet&nbsp;: évaluation des quotas de vente, dépenses réelles vs. budget, plage de performance (bon/satisfaisant/faible).<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_7.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un nuage de points avec des repères en forme de croix et de cercle."></p></td><td><p><b>Nuage de points</b>&nbsp;: étudier la relation entre différentes variables.</p><p>Exemples de sujet&nbsp;: risques des hommes et des femmes d'avoir un cancer du poumon à différents âges, tendances d'achat de smartphones et leur répartition entre acheteurs de la première heure et retardataires, coûts d'expédition de différentes catégories de produit dans différentes régions.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_8.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique à barres qui affiche une courbe en cloche."></p></td><td><p><b>Histogramme</b>&nbsp;: comprendre la répartition de vos données.</p><p>Exemples de sujet&nbsp;: nombre de clients par taille d'entreprise, performance des étudiants à un examen, fréquence d'un défaut sur un produit.</p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_9.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte du monde avec des marques rouges et roses."></p></td><td><p><b>Carte avec symboles</b>&nbsp;: afficher des totaux plutôt que des taux. Les faibles différences ne seront pas facilement visibles ici. Gardez ce point en tête lors de votre choix.</p><p>Exemples de sujet&nbsp;: nombre de clients dans différentes zones géographiques.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_10.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte de zone avec des régions rouges et roses."></p></td><td><p><b>Cartes de zone</b>&nbsp;: afficher des taux plutôt que des totaux. Utilisez des zones géographiques simples et pertinentes.</p><p>Exemples de sujet&nbsp;: taux d'utilisation d'Internet dans certaines zones géographiques, prix de l'immobilier dans différents quartiers.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-fr/Img/bp_visual_best_practices_11.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique en boîte à moustaches."></p></td><td><p><b>Boîte à moustaches</b>&nbsp;: présenter la distribution d’un ensemble de données.</p><p>Exemples de sujet&nbsp;: comprendre vos données d'un coup d'œil, voir comment les données sont biaisées, repérer les valeurs atypiques.<br></p></td></tr></tbody></table>

## Disposition

Il est important de réfléchir à la manière dont le public va « lire » votre tableau de bord. L'objectif de votre tableau de bord est de guider le lecteur à travers plusieurs vues de manière coordonnée, et de raconter l'histoire de chaque insight. Les différentes informations doivent être organisées de façon logique, afin de garantir une certaine « fluidité ». Un tableau de bord conçu dans le respect des meilleures pratiques permettra aux utilisateurs de découvrir et comprendre plus facilement les informations importantes. Prenez en considération la manière dont vous guidez le lecteur de votre tableau de bord. Le sens de lecture est-il facile à identifier ?

La théorie du design conseille plusieurs approches pour réussir. La disposition des éléments est un élément essentiel d’une conception de tableau de bord réussie. Voici quelques concepts à prendre en considération lors de la création de visualisations :

- Présentation en journal/empilée : le contenu le plus important est en haut ou à gauche de la visualisation, car les utilisateurs parcourent le tableau de bord de haut en bas et de gauche à droite pour accéder au contenu.
- Espace libre : utilisez l’espace négatif (blancs) et le remplissage pour délimiter les sections de votre visualisation. N’utilisez pas des lignes épaisses en grille comme dans un tableau.
- Taille : la taille des éléments de contenu les plus importants (indicateurs, visualisations récapitulatives, etc.) doit être plus importante que celle des autres éléments.
- Type d'appareil : avec des tableaux de bord adaptés aux différents appareils, vous pouvez créer une expérience d'affichage optimale pour ordinateurs de bureau, ordinateurs portables, tablettes et smartphones.

## Couleur

La couleur est l’une des caractéristiques esthétiques les plus puissantes car elle attire l’attention. C’est ce que l’on remarque en premier. Elle permet de mettre en évidence des informations particulières ou d’identifier instantanément des valeurs atypiques, mais ne constitue pas une ressource illimitée.

Il est essentiel d’utiliser les couleurs efficacement pour produire des visualisations de qualité. Le type de couleur (avertissement ou mise en évidence), la création de palettes personnalisées et la cohérence sont des aspects importants à intégrer dans vos normes.

Vous devez utiliser les bonnes couleurs pour créer des récits analytiques cohérents qui marquent les esprits. Points clés à prendre en considération pour réussir vos tableaux de bord :

- Gestion du choix de couleur : les couleurs principales que vous utilisez doivent rester neutres. Grâce aux niveaux de gris, par exemple, vous optimisez les possibilités de contraste et de visibilité pour vos points de données. Les couleurs que vous utilisez pour mettre l'accent sur les éléments ou attirer l'attention doivent refléter votre marque. Utilisez ces couleurs avec parcimonie pour attirer l'attention sur les informations clés dans vos données.
- Types de couleur : vous devez comprendre quand utiliser des couleurs séquentielles, divergentes, pour la catégorisation, pour la mise en évidence ou pour attirer l'attention.
- [Palettes de couleurs personnalisées](https://help.tableau.com/current/pro/desktop/fr-fr/formatting_create_custom_colors.htm) : créez vos propres palettes aux couleurs de votre entreprise pour créer un sentiment d’uniformité et proposer des éléments que les nouveaux utilisateurs pourront reconnaître.
- Cohérence : vérifiez vos visualisations pour vous assurer qu’une seule couleur (le rouge, par exemple) n’a pas plusieurs significations différentes. Les couleurs similaires ou en double peuvent donner la fausse impression que des éléments sont liés.
- Accessibilité : tenez compte des utilisateurs daltoniens dans votre processus de conception.

## Titres et sous-titres

Les titres rendent le tableau de bord plus clair pour le public. Avec les sous-titres, vous pouvez ajouter du contexte pour expliquer comment interagir avec la feuille de calcul ou le tableau de bord. Cet outil puissant permet de rendre les tableaux de bord plus facilites à parcourir. Dans cet exemple, la question suscite l’intérêt du public, puis lui explique comment trouver une réponse à l’aide du tableau de bord.

![https://cdns.tblsft.com/sites/default/files/blog/4\_51.png](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_visual_best_practices_12.png)

Titre et sous-titre efficaces

De la même manière, en remplaçant le titre de filtre par quelque chose de plus intuitif, vous pouvez guider vos utilisateurs et leur indiquer la manière d'interagir avec le tableau de bord.

![https://cdnl.tblsft.com/sites/default/files/blog/2\_114.png](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_changing_your_filter_215x89.png)

Exemple de filtre

## Infobulles

Les infobulles guident le public en soulignant les informations importantes. Dans cet exemple, les champs County et State ressortent car ils sont mis en gras dans une couleur qui se démarque. Il n’est pas nécessaire de partitionner davantage le nuage de points. Les dimensions et mesures importantes et connexes sont ajoutées dans l'infobulle. Cela permet d'économiser de l'espace et de désencombrer le tableau de bord, pour que le lecteur puisse se focaliser sur la recherche d'informations exploitables au lieu de devoir interpréter la visualisation.

![https://cdnl.tblsft.com/sites/default/files/blog/7\_25.png](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_changing_your_filter_1.png)

Infobulle efficace

Si le lecteur trouve quelque chose d'intéressant dans l'infobulle, il peut interagir directement avec celle-ci et observer le reste de la visualisation s'actualiser en conséquence, avec les repères et valeurs atypiques mis en évidence.

![https://cdnl.tblsft.com/sites/default/files/blog/8\_20.png](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_viewer_notices.png)

## Polices

La typographie joue un rôle important. Il peut être tentant d'utiliser de nombreuses polices et tailles de police différentes dans un tableau de bord. Au lieu de céder à cette tentation, définissez une hiérarchie claire pour votre typographie. Cet exemple présente une police de niveau supérieur, une police intermédiaire et une police de niveau inférieur. Le niveau intermédiaire est en bleu pour que le lecteur y focalise son attention. La couleur attire l'œil vers le niveau le plus important (qui n'est pas nécessairement la police de niveau supérieur).

![Un exemple de polices de niveau supérieur, moyen et bas.](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_viewer_notices_1_422x279.png)

Polices de niveau supérieur, intermédiaire et de niveau inférieur (The Big Book of Dashboards)

Assurez-vous de sélectionner les polices de manière à renforcer la hiérarchie visuelle de votre visualisation, à l’aide de la taille, de la graisse, de la couleur et du type.

- Taille : les éléments les plus grands donnent un sentiment d'importance et attirent le regard. Gardez les polices les plus grandes pour les indicateurs, les titres, etc.
- Graisse : les éléments en gras traduisent également un sentiment d'importance et attirent le regard. Vous pouvez utiliser des graisses différentes et les combiner à différentes tailles dans votre visualisation. Par exemple, appliquez une police 24 pt pour votre titre et vos indicateurs, mais ajoutez-y une graisse pour les faire mieux ressortir aux yeux du public.
- Couleur : il est généralement recommandé d'utiliser des teintes de gris et de noir pour les titres, le texte et les indicateurs. Vous pouvez mettre en évidence des indicateurs avec des couleurs, mais attention à trouver un juste équilibre avec les autres couleurs utilisées dans la visualisation. Les couleurs foncées attirent le regard, et il vaut donc mieux utiliser des couleurs claires pour les titres, pour qu'ils ne fassent pas concurrence aux autres éléments.

## Taille du tableau de bord

Par défaut, les tableaux de bord Tableau utilisent une taille fixe. Si vous conservez ce paramètre, assurez-vous de concevoir votre visualisation à la taille dans laquelle elle sera consultée. Vous pouvez également choisir une taille automatique, pour que Tableau adapte automatiquement les dimensions globales d'une visualisation à la résolution de l'écran. Par conséquent, si vous créez par exemple un tableau de bord en 1300 x 700 pixels, Tableau le redimensionnera pour les résolutions inférieures. Le problème, c'est que cette opération peut « chiffonner » les vues ou les barres de défilement. Pour y pallier, utilisez l'option de dimensionnement Plage.

![Un tableau de bord affiche les paramètres de taille minimale et maximale.](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_viewer_notices_2_163x265.png)

Plage de tailles de tableau de bord

Si vous utilisez Tableau Desktop pour créer des tableaux de bord, vous pouvez également concevoir vos vues adaptées à des dispositions pour appareils spécifiques. Ainsi par exemple, sur des tablettes, vous pouvez faire en sorte que votre tableau de bord contienne un ensemble de vues et d’objets, et en affiche un autre sur les téléphones. Consultez la rubrique [Créer des dispositions de tableau de bord pour différents types d'appareils](https://help.tableau.com/current/pro/desktop/fr-fr/dashboards_dsd_create.htm).

## Interactivité du tableau de bord

Lorsque vous concevez un tableau de bord, vous devez penser à votre public et à la manière dont vous allez lui expliquer comment interagir avec. Les utilisateurs chevronnés savent qu'ils peuvent cliquer sur différents éléments pour tester, mais les néophytes ne disposent pas forcément des connaissances nécessaires. Votre rôle est d'aider les utilisateurs à prendre de telles décisions en pleine connaissance de cause, pas au hasard.

Il est important d'indiquer au public de manière évidente comment interagir avec le tableau de bord, par exemple à l'aide de sous-titres expliquant qu'il est possible de cliquer sur un élément ou de le survoler pour afficher des informations complémentaires. Ajoutez des éléments d'interactivité à vos données à l'aide des filtres, des infobulles et des [actions](https://help.tableau.com/current/pro/desktop/fr-fr/actions.htm). Les filtres constituent la manière la plus évidente d'interagir avec un tableau de bord. Les utilisateurs peuvent également interagir avec les visualisations en sélectionnant des repères et en les survolant pour afficher des infobulles. Les actions que vous mettez en place ont un impact sur la navigation et la vue. Ce tableau récapitule les différentes manières d’ajouter des éléments d’interactivité dans les tableaux de bord.

<table class="table--plain"><thead><tr><th><p>Type</p></th><th><p>Description</p></th></tr></thead><tbody><tr><td><p>Surlignage et actions de surlignage</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Retrouvez facilement les données utiles, tout en restant dans le contexte en question.</li><li style="list-style-type: disc;">Affichez les autres repères qui partagent certains attributs.</li><li style="list-style-type: disc;">Retrouvez des données connexes dans différentes feuilles.</li></ul></td></tr><tr><td><p>Filtrage et actions de filtre</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Focalisez-vous sur les données à analyser.</li><li style="list-style-type: disc;">Contrôlez le contexte des données.</li><li style="list-style-type: disc;">Affichez les données pertinentes et masquez les données inutiles.</li></ul></td></tr><tr><td><p>Paramètres</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Explorez différents scénarios de simulation.</li><li style="list-style-type: disc;">Personnalisez vos vues.</li><li style="list-style-type: disc;">Renforcez la flexibilité du tableau de bord.</li></ul></td></tr><tr><td><p>Ensembles et actions d'ensemble</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Mettez à jour les membres d'un ensemble de manière dynamique.</li><li style="list-style-type: disc;">Comparez des parties à un ensemble.</li><li style="list-style-type: disc;">Explorez les hiérarchies.</li><li style="list-style-type: disc;">Mettez à jour un calcul en interagissant avec les données.</li></ul></td></tr><tr><td><p>Infobulles</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Donnez des informations détaillées à la demande.</li><li style="list-style-type: disc;">Désencombrez vos tableaux de bord.</li><li style="list-style-type: disc;">Insérez une visualisation dans une infobulle.</li></ul></td></tr><tr><td><p>Actions d'URL</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Intégrez du contenu externe dans un tableau de bord.</li><li style="list-style-type: disc;">Proposez des informations complémentaires à la demande.</li><li style="list-style-type: disc;">Proposez aux utilisateurs des liens vers des sites Web externes.</li></ul></td></tr><tr><td><p>Navigation dans le tableau de bord</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Guidez les utilisateurs dans votre classeur.</li><li style="list-style-type: disc;">Orientez vos utilisateurs vers du contenu supplémentaire.</li></ul></td></tr></tbody></table>

Lorsque vous concevez un tableau de bord, réfléchissez à la manière d'intégrer des éléments interactifs, et les raisons pour lesquelles il est utile de les intégrer. Posez-vous les questions suivantes :

- Pourquoi un utilisateur doit-il interagir avec le tableau de bord ?
- Quels insights obtiendra-t-il grâce aux éléments interactifs ?

## Conception axée sur la performance

Lorsque nous parlons de [performances](https://help.tableau.com/current/pro/desktop/fr-fr/performance_tips.htm), nous désignons la vitesse avec laquelle vous pouvez travailler dans Tableau. Il peut s'agir de la vitesse de vos analyses, si vous travaillez par exemple dans Tableau Desktop sur une grande base de données d'entreprise pour laquelle l'accès à distance en temps réel est très lent. Il peut s'agir aussi de la vitesse de chargement des vues et tableaux de bord auxquels vous accédez sur Tableau Desktop, depuis Tableau Server ou depuis Tableau Cloud.

Les performances et l'efficacité doivent faire partie intégrante du processus de conception dès le départ. Concevoir des classeurs rapides améliore la satisfaction des utilisateurs, dans la mesure où leur perception de la réactivité des rapports ou tableaux de bord joue un rôle déterminant dans leur réussite.

Plusieurs facteurs rendent un classeur « efficace ». Certains sont techniques, d'autres dépendent de l'utilisateur, mais en général, un classeur efficace est :

- Simple : le classeur est-il facile à créer et ensuite à gérer sur le long terme ? S'appuie-t-il sur les principes de l'analyse visuelle pour présenter clairement les données et le message de son auteur ?
- Flexible : le classeur permet-il de répondre à plusieurs questions ou à seulement une ? Invite-t-il l'utilisateur à l'interaction ou s'agit-il simplement d'un rapport statique ?
- Rapide : le classeur réagit-il rapidement aux actions des utilisateurs ? Il peut s'agir notamment de la rapidité d'ouverture, d'actualisation ou de réponse aux interactions. Cette mesure est subjective, mais en général nous souhaitons qu'un classeur affiche les informations et réagisse aux interactions en quelques secondes seulement.

Divers facteurs, énumérés ci-dessous, ont un impact sur les performances d'un tableau de bord :

- La conception visuelle au niveau du tableau de bord et des feuilles de calcul, par exemple le nombre d’éléments et de points de données, l’utilisation des filtres et des actions, etc.
- Les calculs, notamment leur type, l’emplacement où ils sont effectués, etc.
- Les requêtes, par exemple la quantité de données renvoyées, l’impact du SQL personnalisé, etc.
- Les connexions de données et les données sous-jacentes
- Certaines différences entre Tableau Desktop et Tableau Server ou Tableau Cloud
- D'autres facteurs liés à votre environnement, comme la configuration et la capacité du matériel utilisé pour Tableau Server.

Pour en savoir plus, consultez le livre blanc [L'art de concevoir des classeurs efficaces](https://www.tableau.com/fr-fr/learn/whitepapers/designing-efficient-workbooks).

## Accessibilité

Pour rendre vos vues accessibles au plus grand nombre, ou si vous travaillez dans un environnement soumis aux exigences de la Section 508 de la législation américaine ou à d'autres réglementations en matière d'accessibilité, vous pouvez utiliser Tableau pour créer des vues conformes aux recommandations sur l'accessibilité des contenus Web (WCAG 2.0 AA). Ceci inclut la création de vues accessibles aux utilisateurs qui utilisent des lecteurs d’écran, des claviers braille, la navigation au clavier seulement, etc. Reportez-vous à l'article [Créer des vues de données accessibles](https://help.tableau.com/current/pro/desktop/fr-fr/accessibility_overview.htm) pour en savoir plus. Des ressources supplémentaires sont disponibles sur le [billet « FAQ : Accessibilité »](https://community.tableau.com/s/question/0D54T00000C6nsjSAB/faq-accessibility) dans les forums de la communauté Tableau.