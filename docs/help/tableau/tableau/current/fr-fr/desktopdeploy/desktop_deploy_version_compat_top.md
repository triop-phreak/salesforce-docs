---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d016097059759a81854ca9bd7cef0da1182669ebec6ec191a1100b25ce9702ec
title: Compatibilité des versions de Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 475984dde3f6bca6c91fe810ac4b855b91a8c5fef51fc9893e5c378590f456a5
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Compatibilité des versions de Tableau

Cet article décrit les différents formats de numéro de version et explique comment trouver votre numéro de version. Consultez [Recherche et résolution des problèmes de compatibilité](https://help.tableau.com/current/desktopdeploy/fr-fr/desktop_deploy_compatibility.htm) pour plus d’informations.

## Format du numéro de version

Dans le cas d’une _mise à niveau majeure_, Tableau propose une gamme de nouvelles fonctionnalités et actualise l’apparence de produit. Une _mise à niveau de maintenance_ garantit que le produit inclut des correctifs de sécurité et de bogues.

À compter de la version 2022.3, les versions de maintenance de Tableau Desktop, Tableau Server et Tableau Prep Builder suivent la même séquence.

Dans les versions précédentes, les numéros de version ne suivaient pas la même séquence. Par exemple :

|   | Exemple de mise à niveau majeure | Exemple de première version de maintenance |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop et Server | 2022.1 | 2022.1.1 |

Les versions majeures incluent souvent une gamme de nouvelles fonctionnalités et mises à jour. Si vous tentez de publier votre classeur ou votre flux mis à jour sur une version antérieure de Tableau Server, où ces fonctionnalités ne sont pas disponibles, le classeur ou le flux devient incompatible.

Il n’existe pas de problèmes de compatibilité avec les versions de _maintenance_ (ou mineures), par exemple entre Tableau Desktop version 2022.2.1 et Tableau Desktop 2022.2.2 ou Tableau Desktop 2022.1.4 et Tableau Server version 2022.1.7.

Il existe une exception. Tableau introduit parfois la prise en charge d’un nouveau connecteur avec une version de maintenance, ce qui peut générer des problèmes de compatibilité entre Tableau Desktop et Tableau Server si Tableau Desktop a été mis à niveau, mais pas Tableau Server.

## Trouver la version

Vous pouvez trouver la version majeure et mineure installée de votre produit Tableau en vérifiant le numéro de version dans l’interface utilisateur.

### Tableau Prep Builder

Pour trouver la version de distribution de votre produit, ouvrez Tableau Prep Builder, puis dans le menu supérieur, effectuez l’une des opérations suivantes :

- **Windows** : dans le menu du haut, cliquez sur Aide > À propos de Tableau Prep Builder ou À propos de Tableau Prep.
- **Mac** : dans le menu supérieur, cliquez sur Tableau Prep Builder > À propos de Tableau Prep Builder ou Tableau Prep > À propos de Tableau Prep.

### Tableau Prep Conductor

Tableau Prep Conductor a été introduit comme partie intégrante du module Data Management dans Tableau Server version 2019.1. Pour programmer l’exécution de flux sur Tableau Server, vous devez utiliser Tableau Server version 2019.1 ou ultérieure, et Tableau Prep Conductor doit être activé.

### Tableau Desktop

Pour identifier la version du produit que vous utilisez, avec Tableau Desktop ouvert :

**Windows**

Sélectionnez Aide > À propos de Tableau dans le menu du haut.

**Mac**

Sélectionnez Tableau > À propos de Tableau dans le menu du haut.

### Tableau Server

Pour trouver votre version de Tableau Server, ouvrez Tableau Server dans votre navigateur Web. Dans la barre du menu supérieur, cliquez sur l’icône d’informations ![Un point d’interrogation à l’intérieur d’un cercle.](/tableau/current/fr-fr/desktopdeploy/fr-fr/Img/prep_info_icon_server.png) dans le coin supérieur droit et sélectionnez À propos de Tableau Server. Une boîte de dialogue vous indique quelle version de Tableau Server vous utilisez.

### Tableau Cloud

Pour trouver votre version de Tableau Cloud, ouvrez Tableau Cloud dans votre navigateur Web. Dans la barre de menu supérieure, cliquez sur l’icône d’informations dans le coin supérieur droit et sélectionnez À propos de Tableau Cloud. Une boîte de dialogue vous indique quelle version de Tableau Cloud vous utilisez.

Tableau Prep Conductor a été introduit comme partie intégrante du module Data Management dans Tableau Cloud version 2019.3. Pour programmer l’exécution de flux sur Tableau Cloud, vous devez utiliser Tableau Cloud version 2019.3 ou ultérieure, et Tableau Prep Conductor doit être activé.

## Autres articles de cette section