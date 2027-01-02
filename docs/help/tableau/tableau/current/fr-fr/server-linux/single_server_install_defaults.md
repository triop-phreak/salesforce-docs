---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8996cc37b17ba90fd1107d8807343366e26fd64db185f0c73f10d9abf6d1747e
title: Paramètres par défaut de l’installation du nœud initial
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 309ed32762a8443a04967593c010375d6d4063d6e654830b69dc06592fe766b1
description: Understand the default process configuration for the initial Tableau Server node.
---
[Passer au contenu principal](#main-content)

# Paramètres par défaut de l’installation du nœud initial

Par défaut, le programme d’installation Tableau Server configure le nombre d’instances de processus que Tableau Server exécute sur la base du matériel détecté par le programme d’installation. La configuration par défaut s’applique aux installations sur un seul serveur et au serveur initial dans une installation distribuée.

Vous pouvez calculer la configuration par défaut en fonction des règles suivantes pour chaque processus, où le « nombre de cœurs » désigne le nombre de processeurs physiques :

| Nom du processus | Nombre de processus |
| --- | --- |
| Serveur VizQL | Correspond au nombre de cœurs divisé par quatre, jusqu’à un maximum de quatre instances de processus. |
| Backgrounder | Définir sur deux, à moins que le nombre de cœurs ne soit inférieur à huit. |
| Serveur de cache | Définir sur deux, à moins que le nombre de cœurs ne soit inférieur à huit. |
| Serveur de données | Définir sur deux, à moins que le nombre de cœurs ne soit inférieur à huit. |

Pour tous les autres types de processus, le nombre d’instances de processus est défini sur un, quel que soit le matériel.

Voici un exemple de configuration par défaut pour un ordinateur équipé de 16 cœurs :

| Nom du processus | Nombre de processus |
| --- | --- |
| Serveur VizQL | 4 |
| Serveur d’applications | 1 |
| Backgrounder | 2 |
| Serveur de cache | 2 |
| Serveur de données | 2 |
| Répertoire de fichiers | 1 |
| Moteur de données | 1 |