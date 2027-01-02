---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ffb761339dc780cb84fa84c14009dc7c434eea18220c523ea166912517460950
title: Utilisation de Parlez aux données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef16ea94a26dffcd6164ea1dedc7dcc322050fdff04fa398b497f3264e7d12d0
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[Passer au contenu principal](#main-content)

# Utilisation de Parlez aux données

**Changements importants apportés à Parlez aux données et Métriques**

Les fonctionnalités Parlez aux données et Métriques de Tableau ont été retirées dans Tableau Cloud février 2024 et dans Tableau Server version 2024.2. Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau AI et Tableau Pulse réinventent les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-gpt)

La vue Utilisation de Parlez aux données est un tableau de bord prédéfini qui permet aux administrateurs de site ou de serveur de voir et de comprendre les habitudes d’utilisation et la valeur de Parlez aux données pour un site. Les administrateurs peuvent voir l’augmentation de l’engagement avec Parlez aux données et surveiller les résultats de la formation interne ou des déploiements. Le tableau de bord met en évidence les principaux utilisateurs, sources de données et propriétaires de sources de données de Parlez aux données, ainsi que certaines métriques de valeurs de titres.

![Un tableau de bord illustrant l’utilisation et l’adoption de Parlez aux données, et présentant le nombre d’utilisateurs, de requêtes et de sources de données au fil du temps.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_ask_data_usage.png)

Pour activer Parlez aux données, consultez [Activer ou désactiver Parlez aux données pour un site](https://help.tableau.com/current/server-linux/fr-ca/ask_data_enable.htm).

## Explorer le tableau de bord

La vue Utilisation de Parlez aux données fournit des renseignements concernant Parlez aux données sur l’ensemble du site. Vous pouvez utiliser les métriques suivantes pour comprendre l’engagement des utilisateurs et encourager l’adoption de l’analytique en libre-service dans votre entreprise.

![L’utilisation de Parlez aux données est attestée par 22 utilisateurs, 177 requêtes et 930 sources de données.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_ask_data_usage_top.png)

En haut du tableau de bord, trois métriques de titre donnent un aperçu de l’utilisation de Parlez aux données sur le site.

- Nombre d’utilisateurs sur Parlez aux données : indique le nombre total d’utilisateurs de Parlez aux données sur le site.
- Nombre de requêtes sur Parlez aux données : indique le nombre total de requêtes Parlez aux données émises sur le site.
- Nombre de sources de données utilisées avec Parlez aux données : indique le nombre total de sources de données utilisées avec Parlez aux données.

![Deux graphiques en courbes affichent la croissance des différents utilisateurs et des différents propriétaires de sources de données au fil du temps.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_ask_data_usage_middle.png)

Au milieu du tableau de bord, deux graphiques en courbes vous montrent comment Parlez aux données est utilisé au fil du temps.

- Utilisateurs distincts au fil du temps : indique le nombre distinct d’utilisateurs Parlez aux données au fil du temps.
- Propriétaires distincts de sources de données au fil du temps : indique le nombre distinct de propriétaires de sources de données au fil du temps.

![Trois graphiques à barres répertorient les principaux utilisateurs de données, les principales sources de données et les principaux propriétaires de sources de données.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_ask_data_usage_bottom.png)

Au bas du tableau de bord, trois graphiques à barres répertorient les principaux utilisateurs, sources de données et propriétaires de sources de données de Parlez aux données.

- Principaux utilisateurs de Parlez aux données : répertorie les principaux utilisateurs de Parlez aux données et le nombre total de requêtes émises par chaque utilisateur.
- Principales sources de données de Parlez aux données : répertorie les principales sources de données de Parlez aux données et le nombre total de requêtes émises pour chaque source de données.
- Principaux propriétaires de sources de données de Parlez aux données : répertorie les principaux propriétaires de sources de données de Parlez aux données et le nombre total de sources de données détenues par chaque utilisateur.