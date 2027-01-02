---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b037f48a19472cafe45b6da5222a7af282ad5ca18c3a98cd34885d6b088c61e
title: Vérification orthographique (Tableau Cloud et Tableau Server uniquement)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/spellcheck.md
canonical_url: https://help.tableau.com/current/online/fr-fr/spellcheck.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 037b6e784b7013e13d473d5d573fa161cd4df5d0c98ddf3514ec2f42938f137e
description: Use your browser's spell check on rich text content in Tableau.
products:
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Vérification orthographique (Tableau Cloud et Tableau Server uniquement)

Depuis Tableau 2024.2, vous pouvez utiliser la fonctionnalité de vérification orthographique intégrée de votre navigateur Web pour repérer les erreurs d’orthographe et trouver des suggestions d’orthographe correctes pour votre contenu texte dans les composants de création de texte enrichi suivants de Tableau :

- Infobulles
- Légendes
- Titres des feuilles de calcul
- Titres des tableaux de bord
- Description des tableaux de bord
- Titres des légendes
- Titres des commandes de filtre
- Titres des commandes de paramètres
- Annotations
- Titres des commandes de surlignage
- Titres des commandes des pages
- Titres des histoires
- Description des histoires
- Étiquettes de repères
- Texte alternatif d’une visualisation
- Commentaires sur un champ
- Boîte de dialogue de modification des groupes et des alias

Lors de la saisie de texte dans ces composants de création de texte enrichi, les mots identifiés comme faute d’orthographe possible seront signalés. Par exemple, si vous utilisez Google Chrome ou Safari, les mots sont soulignés par une ligne rouge ondulée. Vous pouvez faire un clic droit sur le mot et voir une liste de suggestions orthographiques depuis votre navigateur Web.

La vérification orthographique n’est actuellement pas prise en charge pour les attributs Tableau, tels que la création de noms de champs personnalisés à l’aide d’éléments SQL.

Cette fonctionnalité étant optimisée par votre navigateur Web, il peut y avoir de légères variations dans l’apparence et les recommandations orthographiques fournies par le navigateur. Si votre texte fait l’objet d’un signalement incorrect, vous pouvez ajouter des mots à la bibliothèque de mots locale de votre navigateur Web.

Le navigateur Web que vous utilisez détermine si la fonctionnalité est activée et quelles langues sont prises en charge. Si vous souhaitez désactiver la vérification orthographique, vous pouvez le faire via les paramètres de vérification orthographique de votre navigateur Web.

## Navigateurs et langues pris en charge

Tableau est disponible dans les langues suivantes : anglais (États-Unis), anglais (Royaume-Uni), néerlandais, français (France), français (Canada), allemand, italien, espagnol, portugais brésilien, suédois, japonais, coréen, chinois traditionnel, chinois simplifié et thaï.

Cette fonctionnalité étant pilotée par votre navigateur Web, assurez-vous de vérifier la documentation de votre navigateur pour vous assurer que le navigateur prend en charge la correction orthographique dans la langue choisie.