---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 386fd813256c5ffb8a54223746f30508495c4e3a7a0f4555188c0eedc40aea52
title: Créer des vues de données accessibles
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b2824200bb3a54ab94e3c5011291a4ceb874fa89f5882de9348996aae3452ac
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des vues de données accessibles

Vous pouvez utiliser Tableau pour créer des tableaux de bord conformes aux Règles pour l’accessibilité des contenus Web (WCAG 2.2 AA). Cette fonction est utile si vous souhaitez rendre vos tableaux de bord accessibles au plus grand nombre de personnes possible, ou si votre travail est soumis aux exigences [de l’article 508 de la législation américaine (« US Section 508 »)](https://www.section508.gov/) ou à d’autres lois et réglementations en matière d’accessibilité. Cela inclut la création de vues accessibles aux utilisateurs disposant de lecteurs d’écran, de claviers en braille ou utilisant la navigation au clavier uniquement, etc.

## Afficher les commandes prenant en charge l’accessibilité

Vous pouvez utiliser Tableau Desktop pour créer une vue accessible qui inclut des éléments conformes aux directives d’accessibilité du contenu Web (WCAG 2.2 AA), puis publier et intégrer cette vue dans une page Web qui s’aligne également sur WCAG 2.2 AA.

L’exemple ci-dessous montre une vue comportant un graphique à nuage de points et inclut divers éléments qui améliorent l’accessibilité. Pour plus d’informations, consultez les sections [Meilleures pratiques pour la création de vues accessibles](https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_best_practice.htm) et [Créer des vues accessibles](https://help.tableau.com/current/pro/desktop/fr-ca/accessibility_create_view.htm).

![Graphique en nuage de points avec légendes des éléments accessibles numérotés de 1 à 8](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/accessibility_callout1.png)  
Titre (1), filtres à une et plusieurs valeurs (2), légendes catégorielles (3), légendes (4), onglets (5), texte alternatif pour les visualisations (6), palette Daltonien (7), fenêtre Afficher les données (8).  

**Remarque :** la palette daltonienne peut vous aider à sélectionner les couleurs pouvant être reconnues par des utilisateurs souffrant de déficiences visuelles. Lorsque vous attribuez des couleurs à différentes valeurs de dimensions, veillez à ce qu’elles affichent un contraste suffisant et à ce qu’elles ne soient pas trop proches les unes des autres sur le spectre clair-foncé.

## Prise en charge supplémentaire pour la création de vues accessibles

Outre les commandes présentées sur l’illustration, Tableau prend également en charge les fonctionnalités suivantes qui vous aident à créer des vues accessibles :

- Navigation au clavier
- Contexte programmatique pour les technologies d’assistance (utilisation de rôles ARIA)
- Texte équivalent pour les graphiques et les visualisations
- Conformité avec les normes de contraste
- Authentification lors de la connexion à Tableau Server pour les vues intégrées
- Texte alternatif pour les visualisations (Tableau Cloud version 23.2 et versions ultérieures)

**Remarque :** si vous utilisez une source de données qui nécessite une authentification, vous pouvez intégrer les informations d’identification de la source de données lors de la publication pour empêcher l’affichage de la page d’authentification et la rendre plus accessible. Pour des informations sur l’intégration d’informations d’identification pour la source de données, consultez la section [Définir les informations d’identification pour accéder à vos données publiées](https://help.tableau.com/current/pro/desktop/fr-ca/publishing_sharing_authentication.htm), « Définir le type d’authentification », Mot de passe intégré.

## Ressources supplémentaires

Les ressources externes suivantes peuvent vous aider lorsque vous créez des vues accessibles.

- [Règles pour l’accessibilité des contenus Web](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [Conseils et outils de contraste des couleurs](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [Analyseur de contraste de couleur](https://www.paciellogroup.com/resources/contrastanalyser/)

**Avis de non-responsabilité :** Bien que nous fassions tout notre possible pour que ces liens vers des sites externes soient précis, à jour et pertinents, Tableau ne peut pas garantir la précision ou l’actualité des pages gérées par des fournisseurs externes. Contactez le site externe pour des réponses aux questions concernant son contenu.

Pour des informations, des recommandations et des exemples de création de vues accessibles, consultez les rubriques suivantes dans cette section.

## Autres articles de cette section