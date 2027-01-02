---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 078d4820e802b8957e6b4bdb41ad443f41b6d26ab7cd29e83bae4f7c8372de3a
title: Meilleures pratiques pour la création de vues accessibles
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/accessibility_best_practice.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/accessibility_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdc2b6f67502e37b665c6171228052eddea95f9d904ac9a31ade580f00e19659
description: Design guidelines for building WCAG 2.2 AA-compliant Tableau views using color, titles, captions, and layout.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques pour la création de vues accessibles

Vous avez créé une excellente vue, et vous voulez la rendre plus accessible afin que tous les utilisateurs puissent voir et comprendre les données.

Tableau prend en charge plusieurs contrôles pour créer des vues accessibles. Ces contrôles sont conformes aux exigences de l’article 508 des États-Unis, ou « US Section 508 », et aux directives pour l’accessibilité des contenus Web (WCAG 2.2 AA). Assurez-vous que le contenu partagé depuis Tableau Cloud ou Tableau Server suive les étapes de la section [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm) et respecte les principes WCAG 2.2 AA suivants :

- **Perceptible** - L’information et les composants de l’interface utilitaire doivent être présentés aux utilisateurs d’une manière qu’ils peuvent comprendre. Envisagez d’inclure des alternatives au texte et des manières différentes de présenter le contenu.
- **Utilisable** - Les composants de l’interface utilisateur et la navigation doivent être accessibles aux utilisateurs faisant appel à différents appareils ou méthodes pour interagir avec la vue.
- **Compréhensible** - L’information présentée dans la vue doit être compréhensible pour vos utilisateurs. Utilisez par exemple des noms et des étiquettes clairement distincts pour les différents éléments affichés dans votre vue.

Suivez les meilleures pratiques décrites dans cet article et dans la section [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm). Vous pourrez ainsi créer des vues accessibles à tous vos utilisateurs lors de leur publication sur Tableau Server ou Tableau Cloud.

## Garder les choses simples

**Principe WCAG 2.1 AA :** Compréhensible

Il se peut que vous souhaitiez communiquer une grande quantité d’information avec votre vue. Les vues denses peuvent toutefois être difficiles à comprendre ou à parcourir à l’aide d’un lecteur d’écran ou d’un clavier. Suivez les recommandations ci-après pour être en mesure de communiquer vos messages, sans toutefois décourager vos utilisateurs avec une vue surchargée.

- Agrégez vos données autant que possible pour réduire le nombre de repères affichés. De ce fait, si la vue affiche plus de 1 000 repères, il se peut que le serveur, et non le navigateur, effectue le rendu de la vue, or les vues avec rendu par le serveur ne sont pas encore prises en charge dans le cadre de la conformité WCAG.
    
    Les utilisateurs peuvent également accéder à la page Afficher les données (activée par défaut) pour vérifier les données sous-jacentes des repères, ou ils peuvent télécharger les données depuis cette page sur une application accessible afin de l’afficher de cette manière.
    
    **Exemple :** cet exemple présente deux vues de graphiques à barres différentes pour illustrer la différence entre une vue détaillée et une vue agrégée.
    
    <table><tbody><tr><th style="text-align: left;">Peu accessible - Trop de repères</th><th style="text-align: left;">Plus accessible - Vue agrégée</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/notaccessible_5000marks.png" alt="Diagramme à colonnes avec 5000&nbsp;repères"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/accessibilitycompliant_aggregated.png" alt="Diagramme à colonnes avec des étiquettes de texte et moins de repères"></td></tr><tr><td><ul><li><p>Un si grand nombre de détails rend la vue plus difficilement compréhensible.</p></li><li><p>La vue affiche plus de 5&nbsp;000&nbsp;repères et n’inclut pas suffisamment de texte pour indiquer ce que représentent les différents repères.</p></li><li><p>Elle est trop difficile à utiliser pour les utilisateurs qui ont besoin de lecteurs d’écran.</p></li></ul></td><td><ul><li><p>Cet exemple montre la même vue avec les données agrégées à un niveau supérieur.</p></li><li><p>Les principaux points de données sont encore inclus, mais les utilisateurs peuvent maintenant mieux les lire et les comprendre.</p></li><li><p>Le nombre de repères est réduit de plus de 5&nbsp;000 à 20 environ.</p></li><li><p>Les utilisateurs peuvent encore lire les détails sous-jacents des repères en mettant la cible de saisie sur la vue et en appuyant sur <span class="uicontrol">Entrée</span> pour ouvrir la page <span class="uicontrol">Afficher les données</span>.</p></li></ul></td></tr></tbody></table>
- Pensez à utiliser des éléments graphiques simples tels que des graphiques à barres ou des graphiques en courbes qui vous permettent d’utiliser du texte, des couleurs et des formes pour ajouter plus de contexte à la vue.
- Limitez le nombre de repères à ceux qui soulignent les points de données les plus importants.

Pour obtenir des renseignements et des exemples sur la construction de ce type de vue, consultez [Garder les choses simples](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm#SimpleAggregated) dans [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm).

## Titres et légendes

**Principe WCAG 2.1 AA :** perceptible, compréhensible

L’ajout d’un texte descriptif aux titres et aux légendes fournit un contexte aux utilisateurs qui utilisent des technologies d’assistance, et peut les aider à comprendre les données de votre vue. Utilisez les règles suivantes pour adapter facilement l’apparence visuelle de Tableau de manière à répondre aux besoins de tous vos utilisateurs.

- Considérez vos vues comme un complément au texte que vous utilisez pour les décrire.
- Utilisez du texte dans les titres et les légendes pour décrire vos visualisations ainsi que l’information que vous montrez.
- Utilisez un langage simple à comprendre. Évitez le jargon, les acronymes ou les abréviations.
- N’incluez pas de mots tels que « image de » ou « photo de » dans vos descriptions textuelles, étant donné que les lecteurs d’écran incluent parfois cette information automatiquement.
- Évitez de tout mettre en majuscules (par exemple les titres), car elles peuvent être difficiles à lire.
    
    **Exemple :** cet exemple montre deux graphiques à barres différents. L’un utilise très peu de texte, et l’autre utilise des titres et des légendes pour ajouter du contexte
    
    <table><tbody><tr><th style="text-align: left;">Peu accessible - Trop peu de texte</th><th style="text-align: left;">Plus accessible - Ajout de texte descriptif pour fournir un contexte</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/accessibility_NoTitlesandCaptions.png" alt="Diagramme à colonnes avec un minimum de texte"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/accessibility_MoreTitlesandCaptions.png" alt="Diagramme à colonnes avec titres et légendes ajoutés"></td></tr><tr><td><ul><li><p>Un titre ne comportant qu’un mot n’est pas suffisamment descriptif.</p></li><li><p>Les repères sont différenciés par couleur et par taille. Par contre, sans texte supplémentaire, il peut être difficile de comprendre le contexte de ces repères.</p></li><li><p>Aucune légende ou aucun texte explicatif n’aide à comprendre cette vue.</p></li></ul></td><td><ul><li><p>Cet exemple montre la même vue, mais inclut un texte explicatif supplémentaire à la fois dans le titre et la légende.</p></li><li><p>Les mêmes différenciateurs d’échelle de couleur de contraste et de taille sont utilisés, mais les étiquettes sont ajoutées aux repères en barres pour fournir un contexte supplémentaire.</p></li></ul></td></tr></tbody></table>

Pour obtenir des renseignements et des exemples sur la création d’une vue incluant du texte pour le contexte, consultez [Afficher plus de texte et le rendre utile](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm#UseText) dans [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm).

## Texte supplémentaire

**Principe WCAG 2.1 AA :** perceptible, compréhensible

En ajoutant du texte sans vous limiter à des titres ou des légendes, vous pouvez aider les utilisateurs à comprendre le contexte de votre présentation, et mieux décrire la relation entre les différentes commandes (telles que les légendes et les filtres) et vos données.

Appliquez les règles suivantes lorsque vous ajoutez un texte supplémentaire :

- Utilisez du texte dans les en-têtes de légendes ou de filtres pour décrire la commande et son action. Vous pouvez également utiliser les zones de texte d’un tableau de bord pour donner du contexte à vos visualisations afin de décrire plus en détail ce que vous montrez.
- Ajoutez un texte de remplacement aux visualisations. Tableau a commencé à générer automatiquement du texte de remplacement pour les visualisations dans Tableau 23.1. Dans Tableau 23.2 et versions ultérieures, vous pouvez modifier le texte de remplacement généré automatiquement pour étoffer le contexte que vous savez important pour votre public.
- Reportez-vous aux commandes par étiquette dès que possible. Par exemple, si vous changez l’étiquette d’une légende de **Sous-catégorie** en **Clé de couleur pour le type de produit**, vous pouvez aider les utilisateurs à comprendre la relation entre les commandes et les données.
- Si vous utilisez un texte de lien dans votre vue, utilisez un texte décrivant où le lien emmène l’utilisateur. Par exemple, utilisez un texte de lien tel que « Statistiques du réchauffement climatique pour 1990- 2020 ». Évitez les expressions telles que « Cliquez ici », « Plus » ou « En savoir plus ». Ces exemples de texte de lien sont trop génériques et peuvent être source de confusion pour les utilisateurs.
- **Exemple :** l’exemple suivant montre deux graphiques à bulles. Une vue utilise uniquement le texte qui s’affiche par défaut lors de la création d’une vue, tandis qu’une autre vue contient un texte supplémentaire qui étoffe le contexte de la vue et vous aide à transmettre le sens de votre message.
    
    <table><tbody><tr><th style="text-align: left;">Peu accessible - Trop peu de texte</th><th style="text-align: left;">Plus accessible - Davantage de texte descriptif</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/accessibility_no_text1.png" alt="graphique à bulles avec très peu de texte"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/access_helptextbulbblechart1.png" alt="graphique à bulles avec titre, légendes et plus de texte"></td></tr><tr><td><ul><li><p>Cette vue utilise uniquement le texte par défaut pour le titre de la feuille et les étiquettes par défaut pour les filtres et la légende.</p></li><li><p>Les repères sont différenciés par taille et par couleur uniquement.</p></li><li><p>La vue n’inclut aucune légende ni aucun texte explicatif permettant de fournir un contexte.</p></li></ul></td><td><ul><li><p>Cet exemple montre la même vue, mais inclut un texte explicatif supplémentaire.</p></li><li><p>Un texte supplémentaire a été ajouté au titre et à la légende pour expliquer la relation des repères et fournir un contexte supplémentaire sur le contenu de la vue.</p></li><li><p>Les étiquettes de repères sont ajoutées pour afficher les chiffres des bénéfices afin que les utilisateurs n’aient pas à se référer uniquement aux couleurs pour comprendre cette information.</p></li></ul></td></tr></tbody></table>

Pour obtenir des renseignements et des exemples sur la création d’une vue incluant un texte supplémentaire pour le contexte, consultez les sections [Afficher plus de texte et le rendre utile](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm#UseText) et [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm#Edit) dans [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm).

## Couleur et contraste

**Principe WCAG 2.1 AA :** perceptible, compréhensible

Vous pouvez utiliser la couleur pour aider à distinguer les repères dans votre vue. Cependant, pour les utilisateurs malvoyants, l’utilisation de la couleur seule ne suffit pas toujours à faire la distinction. L’utilisation d’un trop grand nombre de couleurs rend la vue difficile à comprendre lorsque celle-ci comporte de nombreux repères. Appliquez les règles suivantes lorsque vous utilisez de la couleur dans vos vues :

- Tableau fournit une palette daltonienne que vous pouvez utiliser pour sélectionner les couleurs appropriées pour votre vue. Pour chaque palette de couleurs que vous utilisez, efforcez-vous d’accentuer suffisamment le contraste et d’attribuer des couleurs distinctes les unes des autres sur le spectre clair-foncé.
- Pour les repères de ligne, utilisez des options supplémentaires tels que les formes, la taille et les étiquettes pour mieux les distinguer.
- Utilisez les outils de l’[analyseur de contraste](https://www.paciellogroup.com/resources/contrastanalyser/) pour aider à sélectionner les couleurs de texte et arrière-plans les plus adaptés qui affichent des rapports de contraste suffisants. Assurez-vous que le contraste des couleurs est accentué et conforme aux normes de rapport de contraste de 4.5 :1 (3 :1 pour un texte de grande taille).
    
    **Exemple :** cet exemple présente deux graphiques en courbes. L’une d’elles utilise la couleur uniquement pour distinguer les courbes, et l’autre utilise des couleurs plus appropriées, ainsi que des formes, pour différencier les repères
    
    <table><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Peu accessible - Utilise uniquement la couleur pour différencier les repères</th><th style="text-align: left;">Plus accessible - Utilise la couleur et les formes pour différencier les repères</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/accessibility_badcolor.png" alt="graphique en courbes qui affiche uniquement la couleur pour différencier les repères"></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/accessibility_colorshape.png" alt="graphique en courbes qui utilise à la fois la couleur et les formes pour différencier les repères"></td></tr><tr><td><ul><li><p>La vue utilise uniquement la couleur pour distinguer les lignes les unes des autres.</p></li><li><p>Les repères de la vue n’utilisent pas une palette de couleurs qui est entièrement accessible aux utilisateurs souffrant de déficiences visuelles.</p></li></ul></td><td><ul><li><p>Cet exemple affiche la même vue, mais utilise à la fois la couleur et la forme pour identifier les repères.</p></li><li><p>Une légende des couleurs ou une légende des formes portant des titres clairs identifie ce que les couleurs et les formes représentent dans la vue.</p></li></ul></td></tr></tbody></table>

Pour obtenir des renseignements et des exemples sur la création d’une vue utilisant la couleur pour distinguer les repères, consultez [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm#ColorContrast) dans [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm).

## Publication de votre vue

**Principe WCAG 2.1 AA :** perceptible, utilisable, compréhensible

Pour rendre vos vues disponibles à vos utilisateurs, publiez-les sur Tableau Server ou Tableau Cloud. Ensuite, dans le menu de la barre d’outils, cliquez sur Partager. Les utilisateurs peuvent interagir avec les boutons de la vue et de la barre d’outils à l’aide d’un lecteur d’écran ou d’un clavier. Pour plus d’informations, consultez [Accessibilité au clavier pour Tableau sur le Web](https://help.tableau.com/current/public/desktop/fr-ca/access_keyboard_navigation.htm).

Pour des renseignements sur la publication et l’intégration de classeurs, l’endroit où trouver le code d’intégration, et sur la manière de désactiver la barre d’outils, voir [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm#Publish) dans [Créer des vues accessibles](https://help.tableau.com/current/public/desktop/fr-ca/accessibility_create_view.htm).