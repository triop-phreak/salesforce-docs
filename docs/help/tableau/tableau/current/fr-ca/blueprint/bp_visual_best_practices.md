---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb0e3b55762217750775d62d3e27262b13ea001fb57fa0be6f139c0d6dd0d93d
title: Meilleures pratiques visuelles
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_visual_best_practices.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68d5ca140935296cc17108032d15418dec99c69b7763ac3947205bf38d2598a7
description: Blueprint visual best practices for chart choice, layout, color, titles, and tooltips that drive action.
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques visuelles

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Les meilleures pratiques de l’analyse visuelle sont essentielles à l’élaboration de visualisations informatives qui incitent votre public à agir. Un tableau de bord est un succès lorsque les gens peuvent facilement l’utiliser pour obtenir des réponses. Même un beau tableau de bord avec une source de données intéressante pourrait être rendu inutile si votre public ne peut pas l’utiliser pour découvrir de l’information exploitable.

Pensez non seulement comme un analyste, mais aussi comme un concepteur et un consommateur. Les tableaux de bord doivent comporter des éléments interactifs qui sont repérables et prévisibles, suivre une mise en page logique et avoir une conception simplifiée qui facilite la prise de décisions complexes. Il est important de ne pas supposer que les gens savent automatiquement ce qui est nécessaire pour communiquer clairement et efficacement avec les données. Voici quelques liens de documents techniques à partager sur votre intranet d’habilitation :

- [Guide de l’analyse visuelle](https://www.tableau.com/fr-ca/learn/whitepapers/tableau-visual-guidebook)
- [Quel graphique ou diagramme vous convient le mieux?](https://www.tableau.com/fr-ca/learn/whitepapers/which-chart-or-graph-is-right-for-you)
- [De « satisfaisant » à « excellent » : conseils pour des visualisations de données plus efficaces](https://www.tableau.com/fr-ca/learn/whitepapers/good-enough-great-quick-guide-better-data-visualizations)
- [Concevoir des classeurs efficaces](https://www.tableau.com/fr-ca/learn/whitepapers/designing-efficient-workbooks)

Vous trouverez en annexe une liste de livres écrits par des experts renommés en visualisation de données. L’ajout de ces documents techniques et livres blancs aux ressources de votre communauté d’analystes peut mener à une compréhension et à une internalisation plus approfondies des meilleures pratiques visuelles.

## Public

Les meilleures visualisations répondent à un objectif clair et ont un impact sur le public qu’elles visent. Il est important de comprendre ce que vous essayez de communiquer, et à qui vous essayez de le communiquer. Votre public maîtrise-t-il très bien ce sujet ou est-il novice en la matière? De quel type de repères a-t-il besoin? Il peut être utile de réfléchir à ces questions avant la conception, pour que votre tableau de bord soit réussi. Par exemple, pour un public composé de dirigeants, vous présenterez plutôt des données agrégées et des indicateurs clés de performance plutôt que des transactions au niveau des lignes

## Contexte

N’oubliez pas d’inclure du contexte dans vos vues. Les titres, les légendes, les unités et les commentaires aident votre public à mieux comprendre les données présentées. Utilisez toujours vos données et vos éléments visuels pour raconter une histoire. Vous devez comprendre qu’un bon récit ne se limite pas aux données, et tenez compte de ce qui suit :

- Ne négligez pas l’aspect esthétique, car une esthétique efficace touche souvent l’affectif. En d’autres termes, une vue efficace peut entraîner une réaction émotionnelle et favoriser une véritable communication.
- Assurez-vous que vos vues soient visuellement cohérentes et agréables à regarder. Elles sont à votre image et représentent ce qui vous intéresse.
- Utilisez des éléments interactifs qui permettent à vos utilisateurs de manipuler les données, de poser des questions et d’y répondre, et de tirer leurs propres conclusions. Cela leur permettra d’avoir davantage confiance en vos données.
- Créez des vues vivantes et marquantes. Accordez une attention particulière à la structure et au contexte.

## Choix du graphique

Le [choix du graphique](https://www.tableau.com/fr-ca/learn/whitepapers/which-chart-or-graph-is-right-for-you) dépend de la question à laquelle vous essayez de répondre ou des informations que vous essayez de communiquer. Il y a presque toujours un compromis à faire, les différents types de graphiques ayant tous leurs avantages et leurs inconvénients. Vous devez toujours vous demander si le type de graphique choisi est celui qui convient le mieux pour transmettre votre message et s’il sera facile à comprendre pour vos utilisateurs. Ce tableau présente les types de graphiques du panneau Montrez-moi et indique dans quelles situations les utiliser. Cette information devrait être publiée dans votre intranet d’habilitation pour informer les nouveaux utilisateurs.

<table class="table--plain"><thead><tr><th><p>Graphique</p></th><th><p>Description</p></th></tr></thead><tbody><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique linéaire avec trois lignes."></p></td><td><p><b>Graphique linéaire</b>&nbsp;: illustrer les tendances des données en fonction du temps.</p><p>Exemples&nbsp;: variation du cours des actions sur une période de cinq ans, consultation de pages Web pendant un mois, croissance des revenus par trimestre.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_1.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique à barres avec quatre barres."></p></td><td><p><b>Graphique à barres</b>&nbsp;: comparer les données par catégories.</p><p>Exemples&nbsp;: volume de chemises par taille, trafic Web par site d’origine, pourcentage de dépenses par service.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_2.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte de densité avec des carrés verts et oranges de différentes tailles."></p></td><td><p><b>Carte de densité</b>&nbsp;: montrer la relation entre deux facteurs.</p><p>Exemples&nbsp;: analyse par segmentation du marché cible, adoption d’un produit dans différentes régions, clients potentiels par représentant.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_3.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte de densité avec trois lignes et deux colonnes."></p></td><td><p><b>Tableau de mise en valeur</b>&nbsp;: fournir des renseignements détaillés sur des cartes de densité.</p><p>Exemples&nbsp;: pourcentage d’un marché pour différents segments, chiffres de vente dans une région particulière, population de villes pour différentes années.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_4.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte de densité avec des rectangles bleus et rouges de différentes tailles."></p></td><td><p><b>Arborescence</b>&nbsp;: afficher des données hiérarchiques proportionnellement à l’ensemble.</p><p>Exemples&nbsp;: utilisation de l’espace de stockage sur plusieurs ordinateurs, gestion de dossiers d’assistance technique selon leur nombre et leur priorité, comparaison de budgets financiers d’une année à l’autre.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_5.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une grille avec des rectangles rouges et oranges de différentes tailles."></p></td><td><p><b>Diagramme de Gantt</b>&nbsp;: illustrer des durées en fonction du temps.</p><p>Exemples&nbsp;: échéancier de projet, durée d’utilisation d’une machine, disponibilité des joueurs d’une équipe.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_6.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique à barres avec trois barres."></p></td><td><p><b>Graphique à puces</b>&nbsp;: évaluer les performances d’une mesure par rapport à un objectif.</p><p>Exemples&nbsp;: évaluation de quotas de vente, dépenses réelles par rapport au budget, échelle de performances (excellent/bon/mauvais).<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_7.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un nuage de points avec des marques en forme de croix et de cercle."></p></td><td><p><b>Nuage de points</b>&nbsp;: étudier la relation entre différentes variables.</p><p>Exemples&nbsp;: risques des hommes et des femmes d’avoir un cancer du poumon à différents âges, tendances d’achat de téléphones intelligents et leur répartition entre acheteurs de la première heure et retardataires, frais d’expédition de différentes catégories de produit dans différentes régions.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_8.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique à barres qui affiche une courbe en cloche."></p></td><td><p><b>Histogramme</b>&nbsp;: comprendre la répartition des données.</p><p>Exemples&nbsp;: nombre de clients par taille d’entreprise, performance des étudiants à un examen, fréquence d’un défaut sur un produit.</p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_9.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte du monde avec des marques rouges et roses."></p></td><td><p><b>Cartes à symboles</b>&nbsp;: pour afficher des totaux plutôt que des taux. Les petites différences seront difficiles à voir. Gardez ce point en tête lors de votre choix de graphique.</p><p>Exemples&nbsp;: nombre de clients dans différentes zones géographiques.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_10.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Une carte choroplèthe avec des régions rouges et roses."></p></td><td><p><b>Cartes choroplèthes</b>&nbsp;: pour afficher des taux plutôt que des totaux. Utilisez des zones géographiques simples et pertinentes.</p><p>Exemples&nbsp;: taux d’utilisation d’Internet dans certaines zones géographiques, prix des maisons dans différents quartiers.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/bp_visual_best_practices_11.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Un graphique boîte à moustaches."></p></td><td><p><b>Boîte à moustaches</b>&nbsp;: illustrer la distribution d’un ensemble de données.</p><p>Exemples&nbsp;: comprendre les données en un coup d’œil, voir comment les données sont biaisées, repérer les valeurs atypiques.<br></p></td></tr></tbody></table>

## Disposition

Il est important de tenir compte de l’interprétation de votre tableau de bord par vos lecteurs. L’objectif de votre tableau de bord est de guider le lecteur à travers plusieurs vues de manière cohérente, et de raconter l’histoire de chaque découverte. Les différents éléments d’information doivent être organisés de façon logique, afin de garantir une certaine « fluidité ». Un tableau de bord conçu dans le respect des meilleures pratiques permettra aux utilisateurs de découvrir et de comprendre plus facilement l’information importante. Pensez à la façon dont vous guidez leurs yeux sur le tableau de bord. Le sens de lecture est-il facile à trouver?

La théorie du design fournit beaucoup de conseils sur la meilleure façon de réussir. La présentation joue un rôle essentiel dans la conception d’un tableau de bord efficace. Voici quelques concepts à prendre en considération lors de la création de visualisations :

- Présentation en journal ou en Z : le contenu le plus important est en haut ou à gauche de la visualisation, car les utilisateurs parcourent le tableau de bord de haut en bas et de gauche à droite pour accéder au contenu.
- Espace libre : utilisez l’espace négatif (les espaces vides) et les marges pour délimiter les sections de votre visualisation, plutôt que des lignes de quadrillage épaisses comme dans un tableau.
- Taille : les éléments de contenu les plus importants, comme les indicateurs ou les visualisations récapitulatives, doivent occuper plus d’espace que les autres.
- Type d’appareil : avec des tableaux de bord adaptés aux différents appareils, vous pouvez créer une expérience de visualisation optimale pour des ordinateurs de bureau, des ordinateurs portables, des tablettes et des téléphones.

## Couleur

La couleur est l’une des caractéristiques esthétiques les plus puissantes parce qu’elle permet d’attirer l’attention. C’est ce que l’on remarque en premier. Elle permet de mettre instantanément en évidence des renseignements particuliers ou des valeurs atypiques, mais elle ne constitue pas une ressource illimitée.

Il est essentiel d’utiliser les couleurs efficacement pour produire des visualisations de qualité. Le type de couleur (avertir ou attirer l’attention), la création de palettes personnalisées et la cohérence sont les éléments clés à intégrer à vos normes.

L’utilisation correcte de la couleur est essentielle pour produire des histoires de données cohérentes et pertinentes. Les principaux facteurs à prendre en considération pour que le tableau de bord soit efficace sont les suivants :

- Gestion des choix de couleurs : la ou les couleurs principales qui composent la majorité de votre visualisation doivent être des couleurs neutres. À l’aide des différents niveaux de gris, par exemple, vous pouvez maximiser les possibilités de contraste et de visibilité pour vos points de données. Les couleurs que vous utilisez pour mettre l’accent sur les éléments ou attirer l’attention doivent refléter votre marque. Utilisez ces couleurs avec parcimonie pour attirer l’attention sur l’information clé dans vos données.
- Types de couleur : vous devez comprendre quand utiliser des couleurs séquentielles, divergentes, pour la catégorisation, pour la mise en évidence ou pour attirer l’attention.
- [Palettes de couleurs personnalisées](https://help.tableau.com/current/pro/desktop/fr-ca/formatting_create_custom_colors.htm) : créez des palettes aux couleurs de votre entreprise pour assurer une certaine cohérence et fournir des repères aux nouveaux utilisateurs.
- Cohérence : vérifiez vos visualisations pour vous assurer qu’une couleur (p. ex., le rouge), n’a pas plusieurs significations différentes. Des couleurs similaires et répétées peuvent donner la fausse impression que des éléments sont liés.
- Accessibilité : n’oubliez pas de tenir compte du daltonisme dans le processus de conception.

## Titres et sous-titres

Les titres rendent le tableau de bord plus clair pour le public. Avec les sous-titres, vous pouvez ajouter du contexte pour expliquer comment interagir avec la feuille de calcul ou le tableau de bord. C’est un moyen puissant et simple de rendre les tableaux de bord plus faciles à parcourir. Dans l’exemple ci-dessous, la question suscite l’intérêt du public, puis lui montre comment trouver une réponse à l’aide du tableau de bord.

![https://cdns.tblsft.com/sites/default/files/blog/4\_51.png](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_visual_best_practices_12.png)

Titre et sous-titres efficaces

De même, en remplaçant le titre de filtre par quelque chose de plus intuitif, vous pouvez guider vos utilisateurs et leur indiquer la manière d’interagir avec le tableau de bord.

![https://cdnl.tblsft.com/sites/default/files/blog/2\_114.png](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_changing_your_filter_215x89.png)

Exemple de filtre

## Infobulles

Des infobulles guident le public en mettant en évidence des renseignements importants. Dans l’exemple ci-dessous, le comté et l’État sont mis en évidence par l’utilisation de caractères gras et d’une couleur distincte. Il n’est pas nécessaire de diviser davantage le nuage de points. Les dimensions et mesures importantes et connexes sont ajoutées dans l’infobulle. Cela permet d’économiser de l’espace et de désencombrer le tableau de bord pour que les utilisateurs puissent se concentrer sur la recherche d’information exploitable au lieu de devoir interpréter la visualisation.

![https://cdnl.tblsft.com/sites/default/files/blog/7\_25.png](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_changing_your_filter_1.png)

Infobulle efficace

Si le Viewer trouve quelque chose d’intéressant dans l’infobulle, il peut interagir directement avec celle-ci et observer le reste de la visualisation s’actualiser en conséquence, avec les repères et les valeurs atypiques mis en évidence.

![https://cdnl.tblsft.com/sites/default/files/blog/8\_20.png](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_viewer_notices.png)

## Polices

La typographie joue un rôle important. Il peut être tentant d’utiliser de nombreuses polices et tailles de police différentes dans un tableau de bord. Plutôt que de céder à cette tentation, définissez plutôt une hiérarchie claire pour votre typographie. L’exemple ci-dessous utilise des polices de niveau supérieur, intermédiaire et inférieur. Le niveau intermédiaire est en bleu pour attirer l’attention de l’utilisateur Viewer. La couleur attire l’œil vers le niveau le plus important (qui n’est pas nécessairement la police de niveau supérieur).

![Un exemple de polices de niveaux supérieur, intermédiaire et inférieur.](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_viewer_notices_1_422x279.png)

Polices de niveau supérieur, intermédiaire et de niveau inférieur (tiré de The Big Book of Dashboards)

Assurez-vous que le choix de la police permette de renforcer une hiérarchie visuelle dans votre visualisation, que ce soit par la variation de la taille, de la graisse, de la couleur ou du type.

- Taille : les éléments les plus grands donnent un sentiment d’importance et attirent le regard. Utilisez de plus grandes polices pour les indicateurs, les titres, etc.
- Graisse : les éléments en gras traduisent également un sentiment d’importance et attirent le regard. Vous pouvez utiliser des graisses différentes et les combiner à différentes tailles dans votre visualisation. Par exemple, appliquez une police 24 pt à votre titre et à vos indicateurs, mais ajoutez-y une graisse pour les faire mieux ressortir aux yeux du public.
- Couleur : il est généralement recommandé d’utiliser des teintes de gris et de noir pour les titres, le texte et les indicateurs. Vous pouvez mettre en évidence des indicateurs avec des couleurs, mais attention à trouver un juste équilibre avec les autres couleurs utilisées dans la visualisation. Les couleurs foncées attirent le regard, et il vaut donc mieux utiliser des couleurs claires pour les titres, pour qu’ils ne fassent pas concurrence aux autres éléments.

## Taille du tableau de bord

Par défaut, les tableaux de bord Tableau sont configurés pour utiliser une taille fixe. Si vous conservez ce paramètre, assurez-vous de construire votre visualisation à la taille à laquelle elle sera consultée. Vous pouvez également choisir une taille automatique pour que Tableau adapte automatiquement les dimensions globales d’une visualisation à la résolution de l’écran. Cela signifie que si vous concevez un tableau de bord de 1300 x 700 pixels, Tableau le redimensionne pour les écrans de plus petite taille, et parfois il en résulte un écrasement des vues ou des barres de défilement. La fonction de dimensionnement Plage est utile pour éviter ce phénomène.

![Un tableau de bord affiche les paramètres de taille minimale et maximale.](/tableau/current/fr-ca/blueprint/fr-ca/Img/bp_viewer_notices_2_163x265.png)

Plage de tailles de tableau de bord

Si vous utilisez Tableau Desktop pour créer des tableaux de bord, vous pouvez concevoir des présentations adaptées à des appareils spécifiques. Par exemple, vous pouvez faire en sorte que votre tableau de bord affiche un ensemble de visualisations et d’objets sur les tablettes, et un autre sur les téléphones. Consultez l’article [Créer des dispositions de tableau de bord pour différents types d’appareils](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_dsd_create.htm) pour en savoir plus.

## Interactivité du tableau de bord

Lorsque vous concevez un tableau de bord, vous devez penser à votre public et à la manière dont vous allez lui expliquer comment interagir avec ce tableau de bord. Les utilisateurs expérimentés savent qu’ils peuvent cliquer sur différents éléments pour faire des essais, mais les nouveaux utilisateurs ne disposent pas forcément des connaissances nécessaires. Votre travail est de les aider à prendre ces décisions consciemment, pas par accident.

Il est important de rendre toute interactivité évidente pour votre public, même en créant des sous-titres pour lui demander de cliquer ou de survoler un élément pour obtenir plus d’information. Ajoutez des éléments d’interactivité à vos données à l’aide de filtres, d’infobulles et d’[actions](https://help.tableau.com/current/pro/desktop/fr-ca/actions.htm). Les filtres constituent la manière la plus évidente d’interagir avec un tableau de bord. Les utilisateurs peuvent également interagir avec vos visualisations en sélectionnant des repères et en les survolant avec le curseur pour voir les infobulles. Les actions que vous configurez ont un impact sur la navigation et la vue. Ce tableau énumère les différentes manières d’ajouter des éléments d’interactivité dans les tableaux de bord.

<table class="table--plain"><thead><tr><th><p>Type</p></th><th><p>Description</p></th></tr></thead><tbody><tr><td><p>Mise en évidence et actions de mise en évidence</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Trouvez facilement les données utiles, tout en restant dans le contexte en question.</li><li style="list-style-type: disc;">Affichez les autres repères qui partagent certains attributs.</li><li style="list-style-type: disc;">Trouver des données connexes dans différentes feuilles.</li></ul></td></tr><tr><td><p>Filtrage et actions de filtre</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Concentrez-vous sur les données à analyser.</li><li style="list-style-type: disc;">Contrôlez le contexte des données.</li><li style="list-style-type: disc;">Montrez les données pertinentes et masquez les données inutiles.</li></ul></td></tr><tr><td><p>Paramètres</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Explorez des scénarios hypothétiques.</li><li style="list-style-type: disc;">Personnalisez vos vues.</li><li style="list-style-type: disc;">Améliorez la flexibilité du tableau de bord.</li></ul></td></tr><tr><td><p>Ensembles et actions liées aux ensembles</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Mettez à jour de manière dynamique les membres d’un ensemble.</li><li style="list-style-type: disc;">Comparez les parties à l’ensemble.</li><li style="list-style-type: disc;">Explorez les hiérarchies.</li><li style="list-style-type: disc;">Mettez à jour un calcul en interagissant avec les données.</li></ul></td></tr><tr><td><p>Infobulles</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Donnez de l’information détaillée sur demande.</li><li style="list-style-type: disc;">Désencombrez votre tableau de bord.</li><li style="list-style-type: disc;">Insérez une visualisation dans une infobulle.</li></ul></td></tr><tr><td><p>Actions d’URL</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Intégrez du contenu externe dans un tableau de bord.</li><li style="list-style-type: disc;">Fournissez de l’information plus détaillée sur demande.</li><li style="list-style-type: disc;">Offrez aux utilisateurs des liens menant à des sites Web.</li></ul></td></tr><tr><td><p>Navigation dans le tableau de bord</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Guidez les utilisateurs dans votre classeur.</li><li style="list-style-type: disc;">Diriger les utilisateurs vers du contenu supplémentaire.</li></ul></td></tr></tbody></table>

Lorsque vous concevez un tableau de bord, réfléchissez à la manière d’intégrer des éléments interactifs, et les raisons pour lesquelles il est utile de les intégrer. Posez-vous les questions suivantes :

- Pourquoi un utilisateur Viewer doit-il interagir avec le tableau de bord?
- Quels aperçus supplémentaires obtiendra-t-il grâce à l’interactivité?

## Conception axée sur les performances

Lorsque nous parlons de [performances](https://help.tableau.com/current/pro/desktop/fr-ca/performance_tips.htm), nous faisons principalement référence à la vitesse à laquelle vous pouvez travailler dans Tableau. Il peut s’agir de la vitesse de vos analyses, si vous travaillez par exemple dans Tableau Desktop sur une grande base de données d’entreprise pour laquelle l’accès à distance en temps réel est très lent. Il peut s’agir aussi de la vitesse de chargement des vues et des tableaux de bord auxquels vous accédez sur Tableau Desktop, à partir de Tableau Server ou de Tableau Cloud.

Les performances et l’efficacité doivent faire partie intégrante du processus de conception dès le départ. Concevoir des classeurs rapides améliore la satisfaction des utilisateurs, dans la mesure où leur perception de la réactivité des rapports ou tableaux de bord joue un rôle déterminant dans leur réussite.

Plusieurs facteurs contribuent à l’« efficacité » d’un classeur. Certains sont techniques, d’autres dépendent de l’utilisateur, mais en général, un classeur efficace est :

- Simple : Est-il facile de créer le classeur et sera-t-il facile à tenir à jour à long terme? S’appuie-t-il sur les principes de l’analyse visuelle pour présenter clairement les données et le message de son auteur?
- Flexible : Le classeur permet-il de répondre à plusieurs questions que les utilisateurs veulent poser, ou à une seule? Invite-t-il l’utilisateur à l’interaction ou s’agit-il simplement d’un rapport statique?
- Rapide : Le classeur réagit-il assez rapidement pour les utilisateurs? Il peut s’agir notamment de la rapidité d’ouverture, d’actualisation ou de réponse aux interactions. Cette mesure est subjective, mais en général, nous voulons qu’un classeur affiche l’information et réagisse aux interactions en quelques secondes seulement.

Différents facteurs, énumérés ci-dessous, ont un impact sur les performances d’un tableau de bord :

- La conception visuelle, aussi bien au niveau du tableau de bord que des feuilles de calcul, par exemple, le nombre d’éléments, le nombre de points de données ou l’utilisation de filtres et d’actions.
- Les calculs, notamment leur type ou l’endroit où ils sont effectués.
- Les requêtes, par exemple la quantité de données retournées ou l’impact du SQL personnalisé.
- Les connexions de données et les sources de données sous-jacentes.
- Certaines différences entre Tableau Desktop et Tableau Server ou Tableau Cloud
- D’autres facteurs liés à votre environnement, comme la configuration et la capacité du matériel utilisé pour Tableau Server.

Pour en savoir plus, consultez le document technique [L’art de concevoir des classeurs efficaces](https://www.tableau.com/fr-ca/learn/whitepapers/designing-efficient-workbooks).

## Accessibilité

Pour rendre vos vues accessibles au plus grand nombre de personnes, ou si vous travaillez dans un environnement soumis aux exigences de la Section 508 de la législation américaine ou à d’autres réglementations en matière d’accessibilité, vous pouvez utiliser Tableau pour créer des vues conformes aux recommandations sur l’accessibilité des contenus Web (WCAG 2.0 AA). Cela inclut la création de vues accessibles aux utilisateurs disposant de lecteurs d’écran, de claviers en braille ou utilisant la navigation au clavier uniquement, etc. Consultez l’article [Créer des vues de données accessibles](https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_overview.htm) pour en savoir plus. vous trouverez des ressources supplémentaires dans [l’article FAQ : Accessibilité sur les forums »](https://community.tableau.com/s/question/0D54T00000C6nsjSAB/faq-accessibility) de la communauté Tableau.