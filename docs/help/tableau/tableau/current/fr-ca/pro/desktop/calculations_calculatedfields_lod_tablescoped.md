---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fb81225ef34f6eb36e092590c3e90db861a8eea9f82fe60582fac125bc755c1
title: Expressions de niveau de détail limitées à une table
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35a121b314644243c7c0d5be90275fb163ddfb2761b3a12c6c627c5b987d3c35
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Expressions de niveau de détail limitées à une table

Il est possible de définir une expression de niveau de détail au niveau de la table sans utiliser aucun mot-clé d’échelle. Par exemple, l’expression suivante renvoie la date de commande minimum (la plus précoce) pour toute la table :

`{MIN([Order Date])}`

Ceci est équivalent à une expression de niveau de détail FIXED sans déclaration de dimension :

`{FIXED : MIN([Order Date])}`