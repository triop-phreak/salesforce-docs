---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f74ed00fec34fde9d4a7e114797994348e0da6480e28c5939333e78929c01690
title: Incidents de mise en file d’attente Hyper
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/fr-fr/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 340ab44722e849bba6a1db9bc1110d100af17758762e1df6b85c4cfb5148f63c
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Incidents de mise en file d’attente Hyper

Les incidents de _mise en file d’attente Hyper_ seront consignés sous la forme d’un avertissement lorsque les requêtes Hyper sont mises en file d’attente sur le disque. En règle générale, cela se produit lorsqu’il n’y a pas assez de mémoire disponible et que le processus du moteur de données de Tableau Server passe à la mise en file d’attente en écrivant temporairement sur le disque. La rubrique [Moteur de données Tableau Server](https://help.tableau.com/current/server/fr-fr/data_engine2_intro.htm) décrit ce processus plus en détail dans la section sur l’utilisation de la mémoire.

## Qui peut le faire ?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement**.