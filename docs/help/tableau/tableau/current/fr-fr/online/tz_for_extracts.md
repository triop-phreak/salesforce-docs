---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1987a5372fc8ed7f345e7efb6e72cfd2cf7fa07adda3ccddd54f709a20192b2
title: Définir le fuseau horaire du site pour les extraits
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/fr-fr/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6266ea6f503bc104b955c5d8e3aa66d5dc1c0017f6b5e637ae915fbe08c6c7cb
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Modifier les paramètres temporels

Vous aurez peut-être à effectuer deux configurations temporelles lorsque vous utilisez Tableau Cloud.

## Définir le fuseau horaire du site pour les extraits

Le fuseau horaire par défaut pour les sources de données basées sur des extraits dans un site est le Temps universel coordonné (UTC). Les administrateurs de site peuvent définir un fuseau horaire différent.

Pour définir le fuseau horaire du site pour les extraits :

1. Connectez-vous à Tableau en tant qu’administrateur.
2. Sur le site que vous souhaitez configurer, cliquez sur `Settings`.
3. Dans la section `Site Time Zone for Extracts`, sélectionnez un fuseau horaire, puis cliquez sur `Save`.

Dans les champs calculés, des fonctions telles que NOW() ou TODAY() examinent le fuseau horaire. Pour plus d’informations sur les extraits, consultez [Extraire vos données](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_data.htm) dans l’aide de Tableau Desktop.

Le paramètre de fuseau horaire, en plus d’être utilisé pour des sources de données basées sur des extraits, affecte également les extraits internes. Par exemple, quand Tableau se connecte à des sources de données basées sur des fichiers tels que des fichiers texte, un extrait est automatiquement créé en interne. Cela se produit également lorsque Tableau utilise un extrait interne pour intégrer des données provenant de différentes sources.

Le paramètre de fuseau horaire affecte également le rendu des sous-titres des filtres de dates relatives.

**Remarque :** lorsque vous affichez un classeur dans un navigateur, les sous-titres de filtres de dates relatives (par exemple, « 7 derniers jours ») s’affichent en utilisant votre fuseau horaire local. Par contre, le rendu des fichiers exportés (Téléchargement > Image ou Téléchargement > PDF) s’effectue sur le pod Tableau Cloud qui utilise le fuseau horaire du pod. Le sous-titre de filtre exporté peut donc différer de la vue de votre navigateur jusqu’à un jour. Ceci affecte uniquement le texte du sous-titre. Vos données sous-jacentes restent exactes. Pour conserver des sous-titres cohérents dans le navigateur et dans les vues exportées, utilisez plutôt un filtre **Plage de dates** avec des dates de début et de fin fixes.

## Synchroniser l’horloge de votre ordinateur avec UTC

Les horodatages affichés sur votre site Tableau Cloud utilisent le temps universel coordonné (UTC) du pod sur lequel votre site est déployé. Pour vous assurer que l’heure de votre ordinateur correspond à l’heure utilisée par votre site, vous pouvez synchroniser l’horloge système de votre ordinateur avec UTC en utilisant l’une des suggestions suivantes :

- Si votre ordinateur est déployé sur Amazon Web Services (AWS), vous pouvez synchroniser l’horloge système de votre ordinateur à l’aide de sources NTP (Network Time Protocol), comme décrit dans l’article de blog [Gérer l’heure avec le service de synchronisation temporelle d’Amazon](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/) sur le site Web d’AWS.
- Si votre ordinateur est déployé en dehors d’AWS, vous pouvez synchroniser l’horloge système de votre ordinateur à l’aide de l’un des serveurs de temps du National Institute of Standards and Technology (NIST), comme décrit dans [Régler l’horloge de votre ordinateur via Internet à l’aide d’outils intégrés](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its) à la page du système d’exploitation sur le site Web du NIST.