---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4475c3e906ab2a9a0c32d928f2614ea71710a1f3ad789c92ef6261fd4241978b
title: Pilotes de base de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d853b8d5d827b76a411640b3aec0452ca1352c09edfb3cacaec8dede8dd94d2
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Passer au contenu principal](#main-content)

# Pilotes de base de données

Les connecteurs Tableau nécessitent un pilote pour communiquer avec la base de données. Avant de vous pouvoir vous connecter à des sources de données depuis Tableau Server, vous devez installer les pilotes des sources de données auxquelles vous souhaitez vous connecter. Vous trouverez des informations sur les sources de données prises en charge pour Tableau Server sur Linux dans la [page Spécifications techniques de Tableau Server](https://www.tableau.com/fr-ca/products/techspecs#server). Vous trouverez des liens vers les pilotes et des instructions d’installation pour tous les connecteurs pris en charge dans la [page Téléchargement des pilotes](https://www.tableau.com/fr-ca/support/drivers).

**Important :** Vous devez installer le pilote PostgreSQL si vous souhaitez utiliser les [vues administratives](https://help.tableau.com/current/server-linux/fr-ca/adminview.htm) intégrées. Vous pouvez trouver cela sur la [page Téléchargement de pilote](https://www.tableau.com/fr-ca/support/drivers).

## Installation des pilotes sur une installation Tableau Server multinœud

Vous devez installer tous les pilotes de base de données sur le nœud initial d’un groupement Tableau Server. Si vous installez Tableau Server sur plusieurs nœuds, vous devez également installer les pilotes sur chaque nœud exécutant l’un des processus suivants :

- Serveur d’applications (Vizportal)
- Gestionnaire de processus en arrière-plan
- Serveur de données
- VizQL Server

## Arrêter Tableau Server avant de mettre à jour les pilotes

Lors de la mise à jour d’un pilote, nous vous recommandons d’arrêter Tableau Server avant d’installer la nouvelle version du pilote et de désinstaller l’ancienne. Cette opération peut ne pas être obligatoire pour tous les pilotes, mais l’arrêt de Tableau Server garantit que toutes les connexions utilisent le pilote à jour, sans conflit.