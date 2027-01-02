---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 685e46855881b7df3ab5b14b02cd43a12bde73633c061b84acd3210fa163b2a7
title: Connexion privée
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/private_connect.md
canonical_url: https://help.tableau.com/current/online/fr-ca/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47b03df4ad5d989a79d054e77fe345f68a3022d01e2c2aee75a31697621e8d72
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée

La connexion privée utilise AWS PrivateLink pour fournir des connexions sécurisées, privées et dédiées entre vos environnements réseau et Tableau Cloud. En acheminant tout le trafic exclusivement par un espace d’adressage privé, vos données ne transitent jamais par l’Internet public. Cette isolation du réseau contribue au respect de stratégies de sécurité strictes et d’exigences réglementaires en matière de conformité, telles que le RGPD, l’HIPAA et la CCPA.

## Connexion privée sortante

La connexion privée sortante permet aux utilisateurs de se connecter de manière sécurisée depuis Tableau Cloud à des fournisseurs de données hébergés dans le nuage. Elle limite le trafic de données aux réseaux privés et peut simplifier l’architecture en éliminant le recours à d’autres outils, comme Tableau Bridge. Une fois la connexion établie, les utilisateurs Creator utilisent une simple adresse de connexion spéciale, comme ils le feraient pour une connexion standard à une base de données.

Pour plus d’informations, consultez [Connexion privée sortante](https://help.tableau.com/current/online/fr-ca/private_connect_setup_overview.htm).

## Connexion privée entrante

La connexion privée entrante sécurise le trafic provenant du réseau de votre organisation et acheminé vers Tableau Cloud. Elle prend en charge les interactions standard sur une connexion privée, y compris l’accès par navigateur Web, la publication Tableau Desktop, les connexions Tableau Bridge et les appels d’API. Cette approche isole complètement vos données analytiques, les sessions utilisateur et les pages de connexion de l’Internet public.

Pour plus d’informations, consultez [Connexion privée entrante](https://help.tableau.com/current/online/fr-ca/private_connect_inbound.htm).

## Autres articles de cette section