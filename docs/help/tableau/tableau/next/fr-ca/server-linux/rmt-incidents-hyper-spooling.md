---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c55473408478689f574de0d1797511addddf9bf0e208a080ef84a022b149828
title: Incidents de mise en file d’attente hyper
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 316a0ddccf654bf7a6cd851906a9160bce76bcd48e6ed4e665023ceb3a6281b3
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Incidents de mise en file d’attente hyper

Les incidents de _mise en file d’attente hyper_ seront consignés sous la forme d’un avertissement lorsque les requêtes Hyper sont mises en file d’attente sur le disque. En règle générale, cela se produit lorsqu’il n’y a pas assez de mémoire disponible et que le processus du moteur de données de Tableau Server passe à la mise en file d’attente en écrivant temporairement sur le disque. La rubrique [Moteur de données Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-ca/data_engine2_intro.htm) décrit cela plus en détail dans la section sur l’utilisation de la mémoire.

## Qui peut le faire?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement.**