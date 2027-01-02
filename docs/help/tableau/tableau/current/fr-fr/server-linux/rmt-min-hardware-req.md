---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87d1485e54aa35f0ea22c6fde4ea613caaeb303a370ae0e4a394b311074f1509
title: Configuration matérielle minimale requise/Recommandations - Resource Monitoring Tool
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-min-hardware-req.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-min-hardware-req.htm
source_site: help.tableau.com
content_type: documentation
content_hash: efc7d09a605d66fa146733758766c0ee70c37d4d9c0491d13f0064f211db2dbb
description: Minimum hardware requirements and recommendations for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Configuration matérielle minimale requise et recommandations pour Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool gère l’ensemble du traitement, de l’agrégation, du stockage et de l’interface Web des données de surveillance collectées à partir de votre installation Tableau Server.

##  Recommandations matérielles minimales pour le Serveur RMT

Pour des fins de production, l’ordinateur sur lequel vous installez Resource Monitoring Tool doit présenter au minimum la configuration matérielle ci-dessous :

- 8 cœurs CPU physiques (16 vCPU)
- Les processeurs doivent prendre en charge les ensembles d’instructions SSE4.2 et POPCNT
- 64 Go de RAM
- 500 Go d’espace disque pour le Serveur RMT
- Disque SSD ou similaire pour les performances

Pour les installations du Serveur RMT qui correspondent au matériel minimum spécifié ci-dessus, Resource Monitoring Tool peut fournir des rapports de performances pour un déploiement Tableau Server fournissant jusqu’à 10 000 vues par heure.

Pour les déploiements prenant en charge davantage de chargements de vues par heure ou un nombre très élevé de tâches en arrière-plan, des retards de données peuvent se produire. Dans ces cas, vous devrez peut-être mettre à niveau votre matériel.  

## Agent Resource Monitoring Tool - Utilisation des ressources

L’Agent Resource Monitoring Tool surveille les processus Système d’exploitation et Tableau Server ainsi que les fichiers journaux et envoie les métriques de performances et les données des journaux Tableau à Resource Monitoring Tool pour un traitement quasiment en temps réel. L’Agent doit être installé sur chaque machine qui exécute Tableau Server.

Sur les installations de Tableau Server qui correspondent à la [Configuration matérielle minimale requise et recommandée pour Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/server_hardware_min.htm#minimum-hardware-requirements-for-installation), voici à quoi vous attendre :

- En général, d’après nos observations, l’Agent utilise en moyenne 0 à 5 % du processeur avec des pics peu fréquents au-dessus. Notre objectif de performance est une utilisation moyenne du processeur de 10 % ou moins.
- L’agent utilise généralement 200 Mo de RAM ou moins avec des pics peu fréquents pendant les périodes d’activité plus intense de Tableau Server.
- Un minimum de 10 Go d’espace disque libre est recommandé pour la machine sur laquelle l’Agent est installé.

## Installation dans un environnement de cloud

Resource Monitoring Tool peut être installé sur une machine virtuelle dans n’importe quel environnement de cloud que vous utilisez pour vos serveurs Tableau. La machine virtuelle sur laquelle le Serveur RMT est installée devra répondre aux mêmes exigences matérielles minimales que celles [décrites ci-dessus](#RMT).

## Qui peut le faire ?

Pour installer Resource Monitoring Tool, vous devez avoir remplir toutes les conditions suivantes :

- Administrateur sur l’ordinateur sur lequel vous installez Resource Monitoring Tool.
- Administrateur Tableau Server.
- Administrateur Resource Monitoring Tool.