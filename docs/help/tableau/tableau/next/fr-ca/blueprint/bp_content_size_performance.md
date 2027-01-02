---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad3d5738986bd41b48feea1303801ed2f160b739f1f43a774fcb983000831d9c
title: Taille du contenu et performances
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/v0.0/blueprint/fr-ca/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4822cce324d8caa6da64f817dfe1f72e8b04e9c874463a6aeeff49ea75bd2b09
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[Passer au contenu principal](#main-content)

# Taille du contenu et performances

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Dans Tableau Server et Tableau Cloud, les performances reposent sur le partage des responsabilités. En effet, les répercussions des tableaux de bord lents et des actualisations d’extraits chronophages s’accumulent et nuisent à l’ensemble du système. Vous devez travailler avec les utilisateurs pour faire en sorte que les performances atteignent les objectifs attendus, d’après les seuils de performances que vous avez définis. Les tableaux de bord ci-dessous sont accessibles dans les [vues administratives par défaut](https://help.tableau.com/current/blueprint/fr-ca/bp_administrative_views.htm#default-administrative-views) de Tableau Server et de Tableau Cloud. L’accès aux vues administratives dans Tableau Server ou Tableau Cloud doit etre defini sur Administrateur de serveur ou Créateur d’administrateur de site selon votre [rôle sur le site](https://help.tableau.com/current/server/fr-ca/users_site_roles.htm).  

1. Quelles sont la distribution des classeurs et la taille des sources de données? (Hebdomadaire)

![https://help.tableau.com/current/server/fr-ca/Img/adminview\_space.png](/tableau/next/fr-ca/blueprint/fr-ca/Img/bp_content_size_performance.png)

1. Tableau Server uniquement : Combien de temps faut-il pour charger les vues? (Toutes les semaines) : Avez-vous établi une attente de délai de chargement pour déterminer si le chargement d’un classeur est trop lent? Avez-vous une procédure d’exception en place?

![https://help.tableau.com/current/server/fr-ca/Img/adminview\_loadtime.png](/tableau/next/fr-ca/blueprint/fr-ca/Img/bp_content_size_performance_1.png)

1. Quels-sont les extraits qui offrent le meilleur rendement? (Toutes les semaines) : Voir les succès et les échecs des extraits et déterminer si vous éprouvez de longs délais d'actualisation des extraits.

![https://help.tableau.com/current/server/fr-ca/Img/adminview\_extract.png](/tableau/next/fr-ca/blueprint/fr-ca/Img/bp_content_size_performance_2.png)

1. Tableau Cloud uniquement : Quelles sont les performances des clients Tableau Bridge? (Hebdomadaire)

![https://help.tableau.com/current/online/fr-ca/Img/adminview\_bridge\_extracts.png](/tableau/next/fr-ca/blueprint/fr-ca/Img/adminview_bridge_extracts.png)

1. Les abonnements sont-ils mis à disposition en temps et en heure? (Hebdomadaire)

![https://help.tableau.com/current/server/fr-ca/Img/adminview\_nonextract.png](/tableau/next/fr-ca/blueprint/fr-ca/Img/bp_content_size_performance_3.png)

## Accélérateurs Tableau

Les [accélérateurs Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/accelerators.htm) sont des tableaux de bord prédéfinis vous aidant à démarrer rapidement l’analyse de vos données. Notre collection d’accélérateurs se compose de deux tableaux de bord utilisés par des administrateurs pour améliorer les temps de chargement des tableaux de bord à grande échelle; consultez le [blog Tableau pour en savoir davantage](https://www.tableau.com/fr-ca/blog/how-improve-dashboard-load-times-people-and-processes).  
  
Vous pouvez accéder à tous les accélérateurs sur [Tableau Exchange](https://exchange.tableau.com/) et dans Tableau Desktop. En outre, certains accélérateurs peuvent être utilisés lorsque vous créez un classeur dans Tableau Cloud.