---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60328df785831c20be009e135da5a12f9987f71afe7f8947007a3db4115a8212
title: Incidents de mise en file d’attente Hyper
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbb75281a7fae78062a7eb66c23e91f9f5686ba1aefb7675af2c8289a21bb361
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Incidents de mise en file d’attente Hyper

Les incidents de _mise en file d’attente Hyper_ seront consignés sous la forme d’un avertissement lorsque les requêtes Hyper sont mises en file d’attente sur le disque. En règle générale, cela se produit lorsqu’il n’y a pas assez de mémoire disponible et que le processus du moteur de données de Tableau Server passe à la mise en file d’attente en écrivant temporairement sur le disque. La rubrique [Moteur de données Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/data_engine2_intro.htm) décrit ce processus plus en détail dans la section sur l’utilisation de la mémoire.

## Qui peut le faire ?

Administrateur Resource Monitoring Tool ou utilisateur Resource Monitoring Tool ayant un rôle **Gestion du serveur/de l’environnement**.