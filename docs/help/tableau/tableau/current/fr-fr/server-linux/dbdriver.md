---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a33d688f7aba383ff2c598bd1243388373cc1e23a0484010b58619f4a2e1c74f
title: Pilotes de base de données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e45af44d0b6d716eb7554e1f6f57adb74afd6cb42bf2d5517e0fb9f523c8cf7
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Passer au contenu principal](#main-content)

# Pilotes de base de données

Les connecteurs Tableau nécessitent un pilote pour communiquer avec la base de données. Avant de vous pouvoir vous connecter à des sources de données depuis Tableau Server, vous devez installer les pilotes des sources de données auxquelles vous souhaitez vous connecter. Vous trouverez des informations sur les sources de données prises en charge pour Tableau Server sur Linux dans la [page Spécifications techniques de Tableau Server](https://www.tableau.com/fr-fr/products/techspecs#server). Vous trouverez des liens vers les pilotes et des instructions d’installation pour tous les connecteurs pris en charge dans la [page Téléchargement des pilotes](https://www.tableau.com/fr-fr/support/drivers).

**Important :** Vous devez installer le pilote PostgreSQL si vous utilisez les [vues administratives](https://help.tableau.com/current/server-linux/fr-fr/adminview.htm). Vous les trouverez dans la [Page de téléchargement du pilote](https://www.tableau.com/fr-fr/support/drivers).

## Installation des pilotes sur un serveur multinœud

Vous devez installer tous les pilotes de base de données sur le nœud initial d’un cluster Tableau Server. Si vous installez Tableau Server sur plusieurs nœuds, vous devez également installer les pilotes sur chaque nœud exécutant l’un des processus suivants :

- Serveur d’applications (Vizportal)
- Backgrounder
- Serveur de données
- VizQL Server

## Arrêter le serveur avant de mettre à jour les pilotes

Lors de la mise à jour d’un pilote, nous vous recommandons d’arrêter Tableau Server avant d’installer la nouvelle version du pilote et de désinstaller l’ancienne. Cette opération peut ne pas être obligatoire pour tous les pilotes, mais si vous arrêtez le serveur, vous aurez l’assurance que toutes les connexions utiliseront le pilote mis à jour sans conflit.