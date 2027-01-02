---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b3d69b2d32102479cf48e5b03800c6362c6e367b6a1fcec0bd9d7ba33670466
title: Utilitaire de rapports sur les pannes serveur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/crashdata_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/crashdata_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5108154df58a60279fded62c12a483e9ba32b41a394041907bb0c4bd51b76070
description: Understand the Server Crash Reporter that sends crash logs to Tableau for diagnosis.
---
[Passer au contenu principal](#main-content)

# Utilitaire de rapports sur les pannes serveur

L’administrateur Tableau Server peut activer une option autorisant l’envoi de fichiers journaux et fichiers associés à Tableau si le serveur rencontre un problème qui entraîne une panne. Ces fichiers sont utilisés par Tableau pour identifier les problèmes à l’origine des pannes et les résoudre. Cette option est désactivée par défaut et ne doit être activée que dans les organisations non soumises à la réglementation relative à la confidentialité des données.

**Important :** n’activez pas les rapports sur les pannes si vos données sont soumises à des réglementations sur la confidentialité.

Si Tableau Server rencontre un problème qui aboutit à une panne, des fichiers journaux et des fichiers de vidage sont générés. Si la fonction de téléversement des données de panne est activée, ces fichiers sont automatiquement rassemblés et compressés dans un package chiffré qui est envoyé en arrière-plan à l’heure programmée. Le package chiffré est envoyé en petites sections afin de limiter l’impact sur les performances du réseau. Un seul rapport sur les pannes est compressé et téléversé à la fois (aucun nouveau rapport sur les pannes n’est compressé tant que le précédent paquet n’a pas été téléversé) et est envoyé dans l’ordre « Premier entré, premier sorti ». Vous pouvez programmer l’envoi pour une fenêtre temporelle à faible utilisation afin de réduire l’impact sur vos utilisateurs.

Le paquet chiffré est constitué de fichiers de vidage de panne et de fichiers journaux qui incluent les éléments suivants :

- Fichiers Crash/Core Dump
- Fichiers journaux d’erreur relatifs à la panne
- Fichiers manifestes relatifs à la panne

Les fichiers peuvent contenir des données incluant :

- Des informations spécifiques à un appareil (par exemple : matériel, système d’exploitation, domaine).
- Un instantané du contenu de la mémoire lors de la panne, y compris les détails de l’activité de l’application, par exemple des informations sur les connexions de données, les actions entreprises par les utilisateurs de Tableau et les données en cours d’utilisation sur Tableau.
- Des informations Tableau incluant des informations identifiables par le client.

## Autres articles de cette section