---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b450bc16ca2af1989cdabd13401e625cf6af820ed170bba0fc57db191e772ec
title: Actions
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6059819df86ba401b216b0051b0ebad66a7184cd9539a1b48e87e1ba8562a0b4
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Actions

Vous pouvez utiliser des actions pour ajouter un contexte et de l’interactivité à vos données. Les utilisateurs interagissent avec vos visualisations en sélectionnant ou en survolant des repères, ou encore en sélectionnant un lien dans un menu d’infobulle. Les actions que vous mettez en place ont un impact sur la navigation et la vue.

Par exemple, dans un tableau de bord présentant les ventes immobilières par quartier, des actions permettent de voir des informations pertinentes relatives au quartier sélectionné. La sélection d’un quartier dans une vue peut déclencher le surlignage d’une carte, le filtrage d’une liste des biens vendus et l’ouverture d’une page Web contenant des données de recensement pertinentes. Pour des informations et exemples associés, consultez [A Rough Guide to Dashboard Actions](https://public.tableau.com/en-us/s/blog/2015/06/rough-guide-dashboard-actions) sur le blog de Tableau Public.

## Types d’actions

Il existe plusieurs types d’actions, chacune répondant à un objectif différent :

- **Filtrer**. Utilisez les données d’une vue pour filtrer les données dans une autre vue.
- **Surligner**. Attirez l’attention sur des repères intéressants en estompant tous les autres.
- **Accéder à l’URL**. Créez des liens hypertexte vers des ressources externes telles qu’une page Web ou un fichier.
- **Accéder à la feuille**. Simplifiez la navigation vers d’autres feuilles de calcul, tableaux de bord ou histoires dans le même classeur.
- **Modifier un paramètre**. Autorisez les utilisateurs à modifier les valeurs d’un paramètre en interagissant directement avec les repères d’une visualisation.
- **Modifier les valeurs d’ensemble**. Autorisez les utilisateurs à modifier les valeurs d’un ensemble en interagissant directement avec les repères d’une visualisation.

## Ordre des opérations

Les actions sont exécutées par Tableau dans un ordre spécifique :

1. Paramètre
2. Ensemble
3. Filtre
4. Accéder à la feuille
5. Surlignage
6. Accéder à l’URL

Dans chaque type, les actions sont exécutées dans l’ordre alphabétique. Autrement dit, s’il y a deux actions de filtrage, l’_« Action de filtrage »_ est exécutée avant _« Ceci est un filtre »_.

## Autres articles de cette section