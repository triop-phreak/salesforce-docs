---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed169136ddf1a3bc16ff3bbb1b347afd4e97b284a391a313c62f2c581efa401e
title: Paramètres par défaut de l’installation du nœud initial
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68a21a68fec88ec77f7abf93c8a62960d2bd07cacb85d44cb9bf380ac4016568
description: Understand the default process configuration for the initial Tableau Server node.
---
[Passer au contenu principal](#main-content)

# Paramètres par défaut de l’installation du nœud initial

Par défaut, le programme d’installation Tableau Server configure le nombre d’instances de processus que Tableau Server exécute sur la base du matériel détecté par le programme d’installation. La configuration par défaut s’applique aux installations sur un seul serveur et au serveur initial dans une installation distribuée.

Vous pouvez calculer la configuration par défaut en fonction des règles suivantes pour chaque processus, où le « nombre de cœurs » désigne le nombre de processeurs physiques :

| Nom du processus | Nombre de processus |
| --- | --- |
| Serveur VizQL | Correspond au nombre de cœurs divisé par quatre, jusqu’à un maximum de quatre instances de processus. |
| Gestionnaire de processus en arrière-plan | Définir sur deux, à moins que le nombre de cœurs ne soit inférieur à huit. |
| Serveur de cache | Définir sur deux, à moins que le nombre de cœurs ne soit inférieur à huit. |
| Serveur de données | Définir sur deux, à moins que le nombre de cœurs ne soit inférieur à huit. |

Pour tous les autres types de processus, le nombre d’instances de processus est défini sur un, quel que soit le matériel.

Voici un exemple de configuration par défaut pour un ordinateur équipé de 16 cœurs :

| Nom du processus | Nombre de processus |
| --- | --- |
| Serveur VizQL | 4 |
| Serveur d’applications | 1 |
| Gestionnaire de processus en arrière-plan | 2 |
| Serveur de cache | 2 |
| Serveur de données | 2 |
| stockage de fichiers | 1 |
| Moteur de données | 1 |