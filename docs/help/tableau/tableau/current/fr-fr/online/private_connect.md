---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b289cedc183a601db4d0a18aff778fb209da3fe083e5aca97e09198f28431f22
title: Connexion privée
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/fr-fr/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5ce83601cfaa203de1f3ccd0ec1d992c312733c7e27deee61238f1ccd7d7e2a
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée

La Connexion privée utilise AWS PrivateLink pour fournir des connexions sécurisées, privées et dédiées entre vos environnements réseau et Tableau Cloud. En acheminant le trafic entièrement sur l’espace d’adressage privé, vos données ne transitent jamais par l’Internet public. Cet isolement réseau permet de répondre aux politiques de sécurité strictes et aux réglementations de conformité telles que le RGPD, l’HIPAA et le CCPA.

## Connexion privée sortante

La Connexion privée sortante permet aux utilisateurs de se connecter en toute sécurité depuis Tableau Cloud aux fournisseurs de données hébergées dans le cloud. Elle limite le trafic de données vers les réseaux privés et peut simplifier l’architecture en supprimant le besoin d’autres outils tels que Tableau Bridge. Une fois la configuration établie, les utilisateurs Creator utilisent simplement une adresse de connexion spéciale exactement comme ils le feraient pour une connexion de base de données standard.

Pour plus d'informations, voir [Connexion privée sortante](https://help.tableau.com/current/online/fr-fr/private_connect_setup_overview.htm).

## Connexion privée entrante

La Connexion privée entrante sécurise le trafic entrant depuis le réseau de votre organisation vers Tableau Cloud. Elle prend en charge les interactions standard sur une connexion privée, y compris l’accès à un navigateur Web, la publication Tableau Desktop, les connexions Tableau Bridge et les appels d’API. De cette manière, vos données analytiques, vos sessions utilisateur et vos pages de connexion sont complètement isolées du Web public.

Pour plus d'informations, voir [Connexion privée entrante](https://help.tableau.com/current/online/fr-fr/private_connect_inbound.htm).

## Autres articles de cette section