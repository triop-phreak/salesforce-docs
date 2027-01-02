---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4352aa31498bb9b5f60df59e59fb2ce1f1e89fec944740059f6ae2e05816bff
title: Taille du contenu et performances
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3b804cd8f43a41feffb5494a6041f09aad6d7eb25deb7bc12b23b6606248b9f
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[Passer au contenu principal](#main-content)

# Taille du contenu et performances

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

Dans Tableau Server et Tableau Cloud, les performances reposent sur le partage des responsabilités. En effet, la lenteur des tableaux de bord et le caractère chronophage de l'actualisation d'extraits se cumulent, pour nuire finalement à l'ensemble du système. Vous devez travailler avec les utilisateurs pour faire en sorte que les performances atteignent les objectifs attendus, d'après les seuils de performances que vous avez définis. Les tableaux de bord ci-dessous sont accessibles dans les [vues administratives par défaut](https://help.tableau.com/current/blueprint/fr-fr/bp_administrative_views.htm#default-administrative-views) de Tableau Server et Tableau Cloud. Pour accéder aux vues administratives dans Tableau Server ou Tableau Cloud, votre [rôle sur le site](https://help.tableau.com/current/server/fr-fr/users_site_roles.htm) doit être Administrateur de serveur ou Administrateur de site - Creator.  

1. Quelle est la distribution de la taille des classeurs et des sources de données ? (Toutes les semaines)

![https://help.tableau.com/current/server/fr-fr/Img/adminview\_space.png](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_content_size_performance.png)

1. Tableau Server uniquement : combien de temps faut-il aux vues pour se charger ? (Toutes les semaines) — Avez-vous défini des attentes en termes de temps de chargement pour pouvoir déterminer lorsqu'un classeur se charge trop lentement ? Avez-vous mis en place une procédure pour les exceptions ?

![https://help.tableau.com/current/server/fr-fr/Img/adminview\_loadtime.png](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_content_size_performance_1.png)

1. Quelles sont les performances des extraits ? (Toutes les semaines) — Analysez les réussites et les échecs des extraits et déterminez si le temps d'actualisation d’extrait est trop long.

![https://help.tableau.com/current/server/fr-fr/Img/adminview\_extract.png](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_content_size_performance_2.png)

1. Tableau Cloud uniquement : quelles sont les performances des clients Bridge ? (Toutes les semaines)

![https://help.tableau.com/current/online/fr-fr/Img/adminview\_bridge\_extracts.png](/tableau/current/fr-fr/blueprint/fr-fr/Img/adminview_bridge_extracts.png)

1. Les abonnements sont-ils mis à disposition en temps et en heure ? (Toutes les semaines)

![https://help.tableau.com/current/server/fr-fr/Img/adminview\_nonextract.png](/tableau/current/fr-fr/blueprint/fr-fr/Img/bp_content_size_performance_3.png)

## Accélérateurs Tableau

Les [Accélérateurs Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/accelerators.htm) sont des tableaux de bord clés en main conçus pour vous aider à bien démarrer vos analyses. Notre collection d'Accélérateurs inclut deux tableaux de bord permettant aux administrateurs d'améliorer les temps de chargement à grande échelle. Pour en savoir plus, [lisez notre article sur le blog Tableau](https://www.tableau.com/fr-fr/blog/how-improve-dashboard-load-times-people-and-processes).  
  
Vous pouvez accéder à l'intégralité des Accélérateurs sur [Tableau Exchange](https://exchange.tableau.com/fr-FR) et dans Tableau Desktop. Par ailleurs, vous pouvez utiliser certains Accélérateurs lorsque vous créez un classeur dans Tableau Cloud.