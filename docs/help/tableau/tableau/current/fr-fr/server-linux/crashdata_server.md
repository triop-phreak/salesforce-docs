---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfb757f8187883985b165d72700f077ce384f69f6901853e05ead93624366706
title: Utilitaire de rapports sur les pannes serveur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/crashdata_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/crashdata_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63f62a4f51b1032b7cbe78c4e1894c8642ea7fcd3ff8272baec4d7d8e56a4fad
description: Understand the Server Crash Reporter that sends crash logs to Tableau for diagnosis.
---
[Passer au contenu principal](#main-content)

# Utilitaire de rapports sur les pannes serveur

L’administrateur Tableau Server peut activer une option autorisant l’envoi de journaux et fichiers associés à Tableau si le serveur rencontre un problème qui entraîne une panne. Ces fichiers sont utilisés par Tableau pour identifier les problèmes à l’origine des pannes et les résoudre. Cette option est désactivée par défaut et ne doit être activée que dans les organisations non soumises à la réglementation relative à la confidentialité des données.

**Important :** n’activez pas les rapports sur les pannes si vos données sont soumises à des réglementations sur la confidentialité.

Si Tableau Server rencontre un problème qui aboutit à une panne, des fichiers journaux et des fichiers de vidange sont générés. Si la fonction de téléchargement des données de panne est activée, ces fichiers sont automatiquement rassemblés et compressés dans un package crypté qui est envoyé en arrière-plan à l’heure programmée. Le package crypté est envoyé en petites sections afin de limiter l’impact sur les performances du réseau. Un seul rapport sur les pannes est compressé et téléchargé à la fois (aucun nouveau rapport sur les pannes n’est compressé tant que le précédent package n’a pas été téléchargé) et est envoyé dans l’ordre « Premier entré, premier sorti ». Vous pouvez programmer l’envoi pour une fenêtre temporelle à faible utilisation afin de réduire l’impact sur vos utilisateurs.

Le package crypté est constitué de fichiers dump de panne et de journaux qui incluent les éléments suivants :

- Fichiers Crash/Core Dump
- Fichiers journaux d’erreur relatifs à la panne
- Fichiers manifestes relatifs à la panne

Les fichiers peuvent contenir des données incluant :

- Des informations spécifiques à un appareil (par exemple : matériel, système d’exploitation, domaine).
- Un instantané du contenu de la mémoire lors de la panne, y compris les détails de l’activité de l’application, par exemple des informations sur les connexions de données, les actions entreprises par les utilisateurs de Tableau et les données en cours d’utilisation sur Tableau.
- Des informations Tableau incluant des informations identifiables par le client.

## Autres articles de cette section