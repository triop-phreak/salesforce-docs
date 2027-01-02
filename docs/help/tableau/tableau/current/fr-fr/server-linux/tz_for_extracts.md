---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39d1836e195ec6bf05f8b0a8dd5052815d15249c689b435414973cb939271a85
title: Définir le fuseau horaire du site pour les extraits
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a93c075f9dadfc6ff56fc0da5c0fb0a0810dd5edb42d8731caa1d9b1f0c0bb25
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Définir le fuseau horaire du site pour les extraits

Le fuseau horaire par défaut pour les sources de données basées sur des extraits dans un site est le Temps universel coordonné (UTC). Les administrateurs de serveur peuvent définir un fuseau horaire différent.

Pour définir le fuseau horaire du site pour les extraits :

1. Connectez-vous à Tableau en tant qu’administrateur.
2. Sur le site que vous souhaitez configurer, cliquez sur `Settings`.
3. Dans la section `Site Time Zone for Extracts`, sélectionnez un fuseau horaire, puis cliquez sur `Save`.

Dans les champs calculés, des fonctions telles que NOW() ou TODAY() examinent le fuseau horaire. Pour plus d’informations sur les extraits, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm) dans l’aide de Tableau Desktop.

Le paramètre de fuseau horaire, en plus d’être utilisé pour des sources de données basées sur des extraits, affecte également les extraits internes. Par exemple, quand Tableau se connecte à des sources de données basées sur des fichiers tels que des fichiers texte, un extrait est automatiquement créé en interne. Cela se produit également lorsque Tableau utilise un extrait interne pour intégrer des données provenant de différentes sources.

Le paramètre de fuseau horaire affecte également le rendu des sous-titres des filtres de dates relatives.

**Remarque :** lorsque vous affichez un classeur dans un navigateur, les sous-titres de filtres de dates relatives (par exemple, « 7 derniers jours ») s’affichent en utilisant votre fuseau horaire local. Par contre, le rendu des fichiers exportés (Téléchargement > Image ou Téléchargement > PDF) s’effectue sur le pod Tableau Cloud qui utilise le fuseau horaire du pod. Le sous-titre de filtre exporté peut donc différer de la vue de votre navigateur jusqu’à un jour. Ceci affecte uniquement le texte du sous-titre. Vos données sous-jacentes restent exactes. Pour conserver des sous-titres cohérents dans le navigateur et dans les vues exportées, utilisez plutôt un filtre **Plage de dates** avec des dates de début et de fin fixes.