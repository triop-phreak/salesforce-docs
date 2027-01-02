---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb26b60ff38317bfdbf7d9b59dd9a8cb746765337d442a7cb1e9be5edd66b9db
title: Trafic vers les sources de données
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/adminview_datasources.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1366412798fccb930e2ef0da322f0530b66f8b8589fe0ca832a47f0a8e5431e
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[Passer au contenu principal](#main-content)

# Trafic vers les sources de données

La vue Trafic vers les sources de données vous permet de voir l’utilisation des sources de données sur votre installation de Tableau Server. Ceci peut vous aider à déterminer les sources de données les plus utilisées et celles qui le sont moins souvent. Vous pouvez filtrer l’information affichée en sélectionnant la source de données, l’action effectuée sur celle-ci et la période. Les administrateurs de serveurs peuvent spécifier le site.

![Un graphique en courbes affiche l’utilisation quotidienne totale de la source de données au cours des sept derniers jours, culminant à 35 le 30 janvier.](/tableau/next/fr-ca/server/fr-ca/Img/adminview_datasource.png)

Une ligne chronologique située en haut de la vue montre comment les sources de données sont utilisées sur une période que vous spécifiez (la période par défaut couvre les 7 derniers jours)  :

- Quelle est l’utilisation totale de la source de données : montre l’utilisation totale de la source de données par jour, en fonction des filtres que vous définissez. Pointez le curseur de la souris sur un point de la ligne pour voir le nombre. Sélectionnez le point pour mettre à jour les autres sections de la vue en fonction de votre sélection.

Deux graphiques à barres situés au bas de la vue montrent les résultats qui sont filtrés par le filtre Interactions min en haut de la vue. Ils montrent les sources de données utilisées le plus souvent et qui utilise des sources de données le plus souvent. Seuls les utilisateurs et les sources de données dont le nombre d’interactions est supérieur ou égal à la valeur d’interactions minimale sont affichés :

- Quelles sources de données sont les plus utilisées : liste des sources de données les plus utilisées. Comme dans les autres sections de la vue, l’information est limitée par les filtres et les sélections que vous effectuez.
- Qui utilise le plus souvent des sources de données : montre les utilisateurs qui utilisent des sources de données le plus souvent. Ceci varie selon les filtres et les sélections que vous effectuez.