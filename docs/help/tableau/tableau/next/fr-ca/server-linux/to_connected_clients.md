---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: baaea13577185c378b89903abea7fce03b1a1f46d31f23c9fbbcaef4bd3750ab
title: Accéder à des sites directement depuis des clients connectés
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 058f780f84adeb1d3469a1a93f5e647118c285512371f484bcaa9eccd8b5124a
description: Manage direct access to sites from connected Tableau clients.
---
[Passer au contenu principal](#main-content)

# Accéder à des sites depuis des clients connectés

Par défaut, Tableau Server autorise les utilisateurs à accéder à un site directement depuis un _client_ Tableau. Il autorise cet accès après que l’utilisateur a fourni des informations d’identification lors de sa connexion initiale depuis le client. Un client dans ce cas est une application ou un service Tableau qui peut échanger des informations avec Tableau Server. Quelques exemples de clients Tableau : Tableau Desktop, Tableau Prep Builder et Tableau Mobile.

Tableau Server établit un _client connecté_ en créant un jeton d’actualisation sécurisé qui identifie de manière unique un utilisateur lorsque ce dernier se connecte depuis le client.