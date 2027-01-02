---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c5588fd05e51f904b24eada7aef758fc65adc407ce528f11af3ef7b015c60cd
title: Configuration matérielle minimale requise/Recommandations - Resource Monitoring Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-min-hardware-req.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-min-hardware-req.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c13cc2fd021cf5e583eaf52aa3f4dd49a59573c4ca4a8693839a862d1254f0a
description: Minimum hardware requirements and recommendations for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Configuration matérielle minimale requise et recommandations pour Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool gère l’ensemble du traitement, de l’agrégation, du stockage et de l’interface Web des données de surveillance collectées à partir de votre installation Tableau Server.

## Recommandations matérielles minimales pour le Serveur RMT

Pour des fins de production, l’ordinateur sur lequel vous installez ou mettez à jour Resource Monitoring Tool doit présenter au minimum la configuration minimale requise ci-dessous :

- 8 cœurs de processeur physiques (16 vCPU)
- Les processeurs doivent prendre en charge les ensembles d’instructions SSE4.2 et POPCNT
- 64 Go de mémoire vive
- 500 Go d’espace disque pour le serveur RMT
- Disque SSD ou similaire pour les performances

Pour les installations du serveur RMT qui correspondent au matériel minimum spécifié ci-dessus, Resource Monitoring Tool peut fournir des rapports de performances pour les déploiements de Tableau Server servant jusqu’à 10 000 vues par heure.

Pour les déploiements avec plus de chargements de vues par heure ou un nombre très élevé de tâches en arrière-plan, des retards de données peuvent se produire. Dans ces cas, vous devrez peut-être mettre à niveau votre matériel.  

## Agent Resource Monitoring Tool - Utilisation des ressources

L’Agent Resource Monitoring Tool surveille le système d’exploitation et les processus et fichiers journaux de Tableau Server et envoie des métriques de performances et des données de journal Tableau au Resource Monitoring Tool pour un traitement en temps quasi réel. L’Agent doit être installé sur chaque machine qui exécute Tableau Server.

Sur les installations de Tableau Server qui correspondent à la [Configuration matérielle minimale requise et recommandée pour Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server_hardware_min.htm#minimum-hardware-requirements-for-installation), voici à quoi s’attendre :

- Nous voyons généralement l’Agent utiliser en moyenne 0 à 5 % de l’UC avec des pics peu fréquents au-dessus. Notre objectif de performance est une utilisation moyenne de l’unité centrale de traitement de 10 % ou moins.
- L’agent utilise généralement 200 Mo de RAM ou moins avec des pics peu fréquents pendant les périodes d’activité plus intense de Tableau Server.
- Un minimum de 10 Go d’espace disque disponible est recommandé pour la machine sur laquelle l’Agent est installé.

## Installation dans un environnement en nuage

Resource Monitoring Tool peut être installé sur une machine virtuelle dans n’importe quel environnement en nuage que vous utilisez pour vos serveurs Tableau. La machine virtuelle sur laquelle le serveur RMT est installé devra répondre aux mêmes exigences matérielles minimales [décrites ci-dessus](#RMT).

## Qui peut le faire?

Pour installer Resource Monitoring Tool, vous devez avoir remplir toutes les conditions suivantes :

- Administrateur sur l’ordinateur sur lequel vous installez Resource Monitoring Tool.
- Administrateur Tableau Server.
- Administrateur Resource Monitoring Tool.