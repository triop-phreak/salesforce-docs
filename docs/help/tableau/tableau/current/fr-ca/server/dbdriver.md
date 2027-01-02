---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6418cc997f6570b8dadcf6dc44fc8d2f878b7f3bdbd25b3193ddfd97a3dafc9
title: Pilotes de base de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/dbdriver.md
canonical_url: https://help.tableau.com/current/server/fr-ca/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7df5e9701152f773b5ae5061829b7603ea8e953a55472987b1704bb4596d1c6
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Passer au contenu principal](#main-content)

# Pilotes de base de données

Les connecteurs Tableau nécessitent un pilote pour communiquer avec la base de données. Avant de vous pouvoir vous connecter à des sources de données depuis Tableau Server, vous devez installer les pilotes des sources de données auxquelles vous souhaitez vous connecter. Vous trouverez des liens vers les pilotes et des instructions d’installation pour tous les connecteurs pris en charge dans la [page Téléchargement des pilotes](https://www.tableau.com/fr-ca/support/drivers).

**Important :** Depuis la version 2023.1.0, vous devez installer le pilote PostgreSQL si vous souhaitez utiliser les [vues administratives](https://help.tableau.com/current/server/fr-ca/adminview.htm) intégrées. Vous pouvez trouver cela sur la [page Téléchargement de pilote](https://www.tableau.com/fr-ca/support/drivers).

## Installation des pilotes sur une installation Tableau Server multinœud

Vous devez installer tous les pilotes de base de données sur le nœud initial d’un groupement Tableau Server. Si vous installez Tableau Server sur plusieurs nœuds, vous devez également installer les pilotes sur chaque nœud exécutant l’un des processus suivants :

- Serveur d’applications (Vizportal)
- Gestionnaire de processus en arrière-plan
- Serveur de données
- VizQL Server

## Arrêter Tableau Server avant de mettre à jour les pilotes

Lors de la mise à jour d’un pilote, nous vous recommandons d’arrêter Tableau Server avant d’installer la nouvelle version du pilote et de désinstaller l’ancienne. Cette opération peut ne pas être obligatoire pour tous les pilotes, mais l’arrêt de Tableau Server garantit que toutes les connexions utilisent le pilote à jour, sans conflit.