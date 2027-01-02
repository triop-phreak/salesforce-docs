---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acd40b519250218aa4639dfe89b97a0f18446066c868f1a378140a6c814c2f76
title: Emprunt d’identité dans SQL Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/impers.md
canonical_url: https://help.tableau.com/current/server/fr-fr/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ea1b7699b6281fc48601a8db2e9faa121563d824022db1d9775e1ed7319062a
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[Passer au contenu principal](#main-content)

# Emprunt d’identité dans SQL Server

On parle d’emprunt d’identité dans le contexte de Tableau Server lorsqu’un compte utilisateur agit au nom d’un autre. Vous pouvez configurer Tableau et Microsoft SQL Server pour qu’ils effectuent une simulation pour les utilisateurs de base de données, de sorte que le compte de base de données SQL Server utilisé par Tableau Server effectue des requêtes au nom des utilisateurs de base de données SQL Server, lesquels sont également des utilisateurs Tableau.

Le principal avantage de cette fonctionnalité est qu’elle permet aux administrateurs de mettre en place et de contrôler leur stratégie de sécurité des données dans un endroit spécifique : leurs bases de données. Lorsque les utilisateurs de Tableau accèdent à une vue avec une connexion en direct à une base de données SQL Server, la vue affiche uniquement ce que les utilisateurs sont autorisés à voir. Autre avantage : les utilisateurs n’ont plus besoin de passer par l’invite de connexion pour accéder à la vue. De plus, les publicateurs de classeur n’ont plus besoin de dépendre de filtres spécifiques à l’utilisateur pour limiter le contenu affiché dans les vues.

## Autres articles de cette section