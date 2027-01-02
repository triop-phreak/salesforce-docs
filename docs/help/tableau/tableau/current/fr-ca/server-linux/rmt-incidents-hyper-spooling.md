---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b90f6f5258480f440f144dbfebc02379b24cf74909e158854c8cacc83b39078b
title: Incidents de mise en file d’attente hyper
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58581412c6576b138a3de15cee61bc75039f1483b01b4e37a596207bd8fcf1d1
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Incidents de mise en file d’attente hyper

Les incidents de _mise en file d’attente hyper_ seront consignés sous la forme d’un avertissement lorsque les requêtes Hyper sont mises en file d’attente sur le disque. En règle générale, cela se produit lorsqu’il n’y a pas assez de mémoire disponible et que le processus du moteur de données de Tableau Server passe à la mise en file d’attente en écrivant temporairement sur le disque. La rubrique [Moteur de données Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/data_engine2_intro.htm) décrit cela plus en détail dans la section sur l’utilisation de la mémoire.

## Qui peut le faire?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement.**