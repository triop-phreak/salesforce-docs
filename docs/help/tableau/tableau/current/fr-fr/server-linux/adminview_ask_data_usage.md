---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01c0c8394bc9e51a37be48062a0c24048819fb0720844549883415ef5f2b702c
title: Utilisation de Parlez aux données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c68ab11abb0bb915f3f4960f5ad40d85593db66b970fb19d2b480afc10ca3caf
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[Passer au contenu principal](#main-content)

# Utilisation de Parlez aux données

**Changements importants à venir pour les fonctionnalités Parlez aux données et Métriques**

Les fonctionnalités Parlez aux données et Métriques de Tableau seront supprimées de Tableau Cloud en février 2024 et de Tableau Server version 2024.2. Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, voir [Comment Tableau AI et Tableau Pulse réinventent l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-gpt)

La vue Utilisation de Parlez aux données est un tableau de bord prédéfini qui permet aux administrateurs de site ou de serveur de voir et de comprendre les habitudes d’utilisation et la valeur de Parlez aux données pour un site. Les administrateurs peuvent voir l’augmentation de l’engagement avec Parlez aux données et surveiller les résultats de la formation interne ou des déploiements. Le tableau de bord met en évidence les principaux utilisateurs, sources de données et propriétaires de sources de données de Parlez aux données, ainsi que certaines métriques de valeurs de titres.

![Un tableau de bord illustrant l’utilisation et l’adoption de Parlez aux données, suivant le nombre d’utilisateurs, de requêtes et de sources de données au fil du temps.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_ask_data_usage.png)

Pour activer Parlez aux données, consultez [Activer ou désactiver Parlez aux données pour un site](https://help.tableau.com/current/server-linux/fr-fr/ask_data_enable.htm).

## Explorer le tableau de bord

La vue Utilisation de Parlez aux données fournit des informations concernant Parlez aux données sur l’ensemble du site. Vous pouvez utiliser les métriques suivantes pour comprendre l’engagement des utilisateurs et encourager l’adoption d’analyses en libre-service dans votre entreprise.

![L’utilisation de Parlez aux données est attestée par 22 utilisateurs, 177 requêtes et 930 sources de données.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_ask_data_usage_top.png)

En haut du tableau de bord, trois métriques de titre donnent un aperçu de l’utilisation de Parlez aux données sur le site.

- Nombre d’utilisateurs sur Parlez aux données : indique le nombre total d’utilisateurs de Parlez aux données sur le site.
- Nombre de requêtes sur Parlez aux données : indique le nombre total de requêtes Parlez aux données émises sur le site.
- Nombre de sources de données utilisées avec Parlez aux données : indique le nombre total de sources de données utilisées avec Parlez aux données.

![Deux graphiques en courbes affichent la croissance des utilisateurs et des propriétaires distincts de sources de données au fil du temps.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_ask_data_usage_middle.png)

Au milieu du tableau de bord, deux graphiques en courbes vous montrent comment Parlez aux données est utilisé au fil du temps.

- Utilisateurs distincts au fil du temps : indique le nombre distinct d’utilisateurs Parlez aux données au fil du temps.
- Propriétaires distincts de sources de données au fil du temps : indique le nombre distinct de propriétaires de sources de données au fil du temps.

![Trois graphiques à barres répertorient les principaux utilisateurs de données, sources de données et propriétaires de sources de données.](/tableau/current/fr-fr/server-linux/fr-fr/Img/adminview_ask_data_usage_bottom.png)

Au bas du tableau de bord, trois graphiques à barres répertorient les principaux utilisateurs, sources de données et propriétaires de sources de données de Parlez aux données.

- Principaux utilisateurs de Parlez aux données : répertorie les principaux utilisateurs de Parlez aux données et le nombre total de requêtes émises par chaque utilisateur.
- Principales sources de données de Parlez aux données : répertorie les principales sources de données de Parlez aux données et le nombre total de requêtes émises pour chaque source de données.
- Principaux propriétaires de sources de données de Parlez aux données : répertorie les principaux propriétaires de sources de données de Parlez aux données et le nombre total de sources de données détenues par chaque utilisateur.