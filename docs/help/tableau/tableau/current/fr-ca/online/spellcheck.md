---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 290a1eb2797a2f32641f15808a6f4618dca13444428b1059d8d3ba6a9243d9e5
title: Vérification de l’orthographe (disponible uniquement dans Tableau Cloud et Tableau Server)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/spellcheck.md
canonical_url: https://help.tableau.com/current/online/fr-ca/spellcheck.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8643ea7a8db820085376c6d92f569203aa251488bb8e048f0b58b71a04f483c6
description: Use your browser's spell check on rich text content in Tableau.
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Vérification de l’orthographe (disponible uniquement dans Tableau Cloud et Tableau Server)

À partir de Tableau 2024.2, vous pouvez utiliser la fonction intégrée de vérification orthographique de votre navigateur Web pour identifier les fautes d’orthographe dans votre contenu texte et obtenir des suggestions de correction pour les composants Tableau de création de texte enrichis suivants :

- Infobulles
- Sous-titres
- Titres de feuille de calcul
- Titres de tableau de bord
- Descriptions de tableau de bord
- Titres de légende
- Titres des contrôles de filtre
- Titres des contrôles de paramètre
- Annotations
- Titres des contrôles de surligneur
- Titres des contrôles de page
- Titres d’histoire
- Descriptions de titre
- Étiquettes de repère
- Texte alternatif des visualisations
- Commentaires de champ
- Boîte de dialogue de modification des groupes et des alias.

Lorsque vous saisissez du texte dans ces composants enrichis de création, les mots contenant possiblement une faute d’orthographe sont identifiés. Par exemple, si vous utilisez Google Chrome ou Safari, les mots sont soulignés d’un trait rouge sinueux. Vous pouvez faire un clic droit sur le mot pour voir la liste des suggestions de corrections proposés par votre navigateur Web.

La vérification orthographique n’est actuellement pas prise en charge pour les attributs Tableau comme la création de noms de champs personnalisés à l’aide d’éléments SQL.

Cette fonctionnalité étant alimentée par votre navigateur Web, l’apparence et les recommandations d’orthographe fournies par votre navigateur peuvent différer légèrement. Si votre texte est identifié comme étant incorrect, vous pouvez ajouter des mots à la bibliothèque de mots locale de votre navigateur Web.

Le navigateur Web que vous utilisez détermine l’activation de la fonction et les langues prises en charge. Si vous souhaitez désactiver la vérification orthographique, vous devez le faire dans les paramètres de la vérification orthographique de votre navigateurs Web.

## Langues et navigateurs pris en charge

Tableau est disponible dans les langues suivantes : anglais (États-Unis), anglais (Royaume-Uni), néerlandais, français (France), français (Canada), allemand, italien, espagnol, portugais brésilien, suédois, japonais, coréen, chinois traditionnel, chinois simplifié et thaï.

Cette fonctionnalité étant optimisée par votre navigateur Web, assurez-vous de consulter la documentation de votre navigateur pour confirmer que le navigateur prend en charge la vérification orthographique dans la langue choisie.