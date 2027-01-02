---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19c271565ecacd0622208dc1596e56df4db57d353861d3219b11a3a4417b2581
title: Accéder à des sites directement depuis des clients connectés
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58453e7655ef8f738021101714fde1a54b0ea6f189d87ab1a2866392ba56059d
description: Manage direct access to sites from connected Tableau clients.
---
[Passer au contenu principal](#main-content)

# Accéder à des sites depuis des clients connectés

Par défaut, Tableau Server autorise les utilisateurs à accéder à un site directement depuis un _client_ Tableau. Il autorise cet accès après que l’utilisateur a fourni des informations d’identification lors de sa connexion initiale depuis le client. Un client dans ce cas est une application ou un service Tableau qui peut échanger des informations avec Tableau Server. Voici quelques exemples de clients Tableau : Tableau Desktop, Tableau Prep Builder et Tableau Mobile.

Tableau Server établit un _client connecté_ en créant un jeton d’actualisation sécurisé qui identifie de manière unique un utilisateur lorsque ce dernier se connecte depuis le client.