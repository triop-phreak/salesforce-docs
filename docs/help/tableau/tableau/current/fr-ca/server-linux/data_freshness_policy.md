---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8208660fba8e28fe1e25b4803ccb4bc755f451266627544afb909230e0e2b6b8
title: Définir une stratégie d’actualisation des données pour les caches de requêtes et l’accélération des vues
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/data_freshness_policy.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/data_freshness_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8acf89c0cbd39c565d7a99baa8a230981eac003b6e1b92dbfaa046eb9f9b0c3
description: Set a data freshness policy to control how long Tableau caches query results for a workbook.
---
[Passer au contenu principal](#main-content)

# Définir une stratégie d’actualisation des données pour les caches de requêtes

## Comprendre l’actualisation des données pour les caches de requêtes

Vous avez créé votre classeur et votre équipe en raffole. Mais parfois, les utilisateurs doivent cliquer sur le bouton Actualiser pour que les données les plus récentes apparaissent dans la visualisation. Vous avez créé le classeur à l’aide d’une connexion en direct, alors pourquoi faut-il actualiser les données? La réponse est simple : les performances.

Pour améliorer les performances, Tableau met en cache les résultats des requêtes utilisées pour récupérer les données, afin que les visites ultérieures puissent réutiliser et renvoyer plus rapidement ces données mises en cache. Vous pouvez cliquer sur le bouton Actualiser pour récupérer les données mises à jour, mais cela peut augmenter les coûts de performances potentiels.

Pour équilibrer les performances et le degré d’actualité des données, définissez une politique d’actualisation des données pour votre classeur. Lorsque vous définissez une politique d’actualisation des données, vos données sont actualisées à l’heure que vous spécifiez. Tableau ne visualisera pas les données mises en cache qui ne répondent pas à la politique d’actualisation que vous avez définie.

## Déterminer qui convient le mieux à votre classeur

Certaines personnes préfèrent éviter la mise en cache afin d’avoir toujours les données les plus récentes, tandis que d’autres peuvent souhaiter des caches volumineux pour réduire les frais généraux et améliorer les performances des classeurs. La première étape de la définition d’une politique d’actualisation des données consiste à déterminer ce qui convient à votre entreprise.

Tableau Cloud actualise les données mises en cache toutes les 12 heures par défaut, et les propriétaires de classeurs peuvent définir des politiques d’actualisation des données au niveau du classeur.

Dans Tableau Server, les administrateurs de serveur peuvent [définir une politique de mise en cache par défaut pour tous les sites sur le serveur](https://help.tableau.com/current/server/fr-ca/config_cache.htm) et les propriétaires de classeurs peuvent définir des politiques d’actualisation des données au niveau du classeur.

**Remarque :** Les stratégies d’actualisation des données ne sont pas disponibles dans Tableau Desktop ou pour les classeurs qui utilisent des sources de données basées sur des extraits et sur des fichiers.

## Modifier la politique d’actualisation des données d’un classeur

Pour modifier la politique d’actualisation des données d’un classeur, vous devez être le propriétaire du classeur et le classeur doit disposer d’une connexion en direct à la source de données.

1. Connectez-vous à un site sur Tableau Cloud ou Tableau Server.
2. Depuis la page d’accueil ou d’exploration, accédez au classeur pour lequel vous souhaitez définir une politique.
3. Utilisez l’icône des trois points (Options supplémentaires) pour ouvrir le menu.
4. Sélectionnez Modifier la stratégie d’actualisation des données….
5. Sélectionnez l’une des options suivantes :  
    Site par défaut (12 heures)  
    Toujours en direct (Tableau obtiendra toujours les données les plus récentes)  
    Vérifiez que les données sont à jour tou(te)s les  
    Vérifiez que les données sont à jour à
6. Sélectionnez OK.

L’option Site par défaut actualise vos données toutes les 12 heures, ce qui constitue une excellente option si votre public utilise régulièrement votre tableau de bord, mais n’a pas besoin d’une actualisation des données à la minute près.

Toujours en direct fournit les données les plus récentes à tout moment, ce qui peut augmenter le temps de chargement.

Veiller à ce que les données soient actualisées tous les... vous permet de spécifier la fréquence d’actualisation des données avec une granularité en minutes, heures, jours ou semaines.

Veiller à ce que les données soient à jour à... vous permet de programmer l’heure et le jour des actualisations de données. Si vous avez une réunion importante tous les lundis, mercredis et vendredis à 9h00, heure du Pacifique, vous pouvez configurer l’actualisation de vos données pour qu’elle ait lieu à 8h45 tous les lundis, mercredis et vendredis. Vous aurez ainsi les données les plus récentes quand votre réunion commencera.