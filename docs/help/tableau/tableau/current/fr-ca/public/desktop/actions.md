---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8061c8fbc825b7e468e438c381b0f7160f341ec9cc8ac28a31100226d295d88f
title: Actions
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21e3368dc9b4595176ccf24ddefc3c347c5ea20f9fccfebd24a28cda076e3484
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Actions

Ajoutez du contexte et de l’interactivité à vos données grâce à des actions. Les utilisateurs interagissent avec vos visualisations en sélectionnant des repères ou en les survolant, ou encore en cliquant sur un lien dans un menu d’infobulle. Les actions que vous configurez varient en fonction de la navigation et de la vue.

Par exemple, dans un tableau de bord présentant les ventes immobilières par quartier, les actions permettent de voir l’information pertinente relative à un quartier sélectionné. La sélection d’un quartier dans une vue peut mettre en évidence le quartier sur une carte, filtrer une liste de maisons et ouvrir une page Web contenant des données de recensement pertinentes. Pour obtenir des renseignements et exemples associés, consultez [A Rough Guide to Dashboard Actions](https://public.tableau.com/fr-ca/s/blog/2015/06/rough-guide-dashboard-actions) sur le blogue de Tableau Public.

## Types d’actions

Il existe plusieurs types d’actions, chacune ayant un objectif différent :

- **Filtrer**. Utilisez les données d’une vue pour filtrer les données dans une autre vue.
- **Mettre en surbrillance.** Attirez l’attention sur des repères intéressants en colorant tous les autres repères.
- **Accéder à l’URL**. Créez des liens hypertexte vers des ressources externes tels qu’une page Web fichier ou un fichier.
- **Accéder à la feuille**. Simplifiez la navigation vers d’autres feuilles de calcul, tableaux de bord ou histoires du même classeur.
- **Modifier un paramètre**. Autorisez les utilisateurs à modifier les valeurs d’un paramètre en interagissant directement avec les repères d’une visualisation.
- **Modifier les valeurs d’ensemble**. Autorisez les utilisateurs à modifier les valeurs d’un ensemble en interagissant directement avec les repères d’une visualisation.

## Ordre des opérations

Les actions sont exécutées par Tableau dans un ordre spécifique :

1. Paramètre
2. Ensemble
3. Filtre
4. Accéder à la feuille
5. Mettre en surbrillance
6. Accéder à l’URL

Dans chaque type, les actions sont exécutées par ordre alphabétique. Autrement dit, s’il y a deux actions de filtre, _« Action de filtre »_ est exécutée avant _« Ceci est un filtre »_.

## Autres articles de cette section