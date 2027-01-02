---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d83c4a90dc03c6a4f43b24ccda5a7696e9c9cf7eb0de899592c036d27ac9c80e
title: Pilotes de base de données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/dbdriver.md
canonical_url: https://help.tableau.com/current/server/fr-fr/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e187f74f6480d046223a0994c1a27f8082ea9a3cbe69b6761dd208c133263bcf
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Passer au contenu principal](#main-content)

# Pilotes de base de données

Les connecteurs Tableau nécessitent un pilote pour communiquer avec la base de données. Avant de vous pouvoir vous connecter à des sources de données depuis Tableau Server, vous devez installer les pilotes des sources de données auxquelles vous souhaitez vous connecter. Vous trouverez des liens vers les pilotes et des instructions d’installation pour tous les connecteurs pris en charge dans la [page Téléchargement des pilotes](https://www.tableau.com/fr-fr/support/drivers).

**Important :** Depuis la version 2023.1.0, vous devez installer le pilote PostgreSQL si vous souhaitez utiliser les [vues administratives](https://help.tableau.com/current/server/fr-fr/adminview.htm) intégrées. Vous les trouverez dans la [Page de téléchargement du pilote](https://www.tableau.com/fr-fr/support/drivers).

## Installation des pilotes sur un serveur multinœud

Vous devez installer tous les pilotes de base de données sur le nœud initial d’un cluster Tableau Server. Si vous installez Tableau Server sur plusieurs nœuds, vous devez également installer les pilotes sur chaque nœud exécutant l’un des processus suivants :

- Serveur d’applications (Vizportal)
- Backgrounder
- Serveur de données
- VizQL Server

## Arrêter le serveur avant de mettre à jour les pilotes

Lors de la mise à jour d’un pilote, nous vous recommandons d’arrêter Tableau Server avant d’installer la nouvelle version du pilote et de désinstaller l’ancienne. Cette opération peut ne pas être obligatoire pour tous les pilotes, mais si vous arrêtez le serveur, vous aurez l’assurance que toutes les connexions utiliseront le pilote mis à jour sans conflit.