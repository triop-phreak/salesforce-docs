---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e18b89503a63868c122be9e0e3a3ca55e6f78c470a442b4caa98cbd9e336cfb
title: Définir le fuseau horaire du site pour les extraits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73bdb8c6c1f86c5b5d339d6772dac5061e9b882094472c3fd2fd86cd23a8a55d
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

Dans les champs calculés, des fonctions telles que NOW() ou TODAY() examinent le fuseau horaire. Pour plus d’informations sur les extraits, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_data.htm) dans l’aide de Tableau Desktop.

Le paramètre de fuseau horaire, en plus d’être utilisé pour des sources de données basées sur des extraits, affecte également les extraits internes. Par exemple, lorsque Tableau se connecte à des sources de données basées sur des fichiers comme des fichiers texte, un extrait est automatiquement créé en interne. De même, cela se produit lorsque Tableau utilise un extrait interne pour intégrer des données provenant de différentes sources.

Le paramètre de fuseau horaire affecte également le rendu des sous-titres des filtres de dates relatives.

**Remarque :** Lors de l’affichage d’un classeur dans un navigateur, les sous-titres des filtres de dates relatives (par exemple, « 7 derniers jours ») s’affichent selon votre fuseau horaire local. Cependant, les fichiers exportés (Télécharger > Image ou Télécharger > PDF) sont rendus sur le pod Tableau Cloud qui utilise le fuseau horaire du pod. La différence entraînée peut aller jusqu’à un jour entre le sous-titre du filtre exporté et la vue de votre navigateur. Cela n’affecte que le texte du sous-titre, tandis que les données sous-jacentes restent exactes. Pour conserver la cohérence des sous-titres des vues du navigateur et des vues exportées, utilisez plutôt un filtre **Plage de dates** avec des dates de début et de fin fixes.