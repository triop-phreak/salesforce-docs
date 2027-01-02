---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c15c43b256e3d1446c82fc7b5119ffe06b742a2bd3e07184674e2bd34c1a9bb8
title: Vues administratives pour les mesures
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d3431d12c7827f9e6baa3388f39047a97953efa1d08108da115b3c3f45e10d5
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[Passer au contenu principal](#main-content)

# Vues administratives pour les mesures

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

Les données du référentiel de Tableau Server ou de Admin Insights de Tableau Cloud sont analysées à l’aide des vues administratives par défaut et personnalisées. Les vues administratives sont des tableaux de bord inclus dans Tableau Server ou Tableau Cloud et elles permettent de comprendre comment les utilisateurs interagissent avec le contenu. Les administrateurs de site ont accès aux [vues administratives par défaut](https://help.tableau.com/current/server/fr-ca/adminview.htm). Pour accéder aux vues administratives, il vous suffit d’utiliser le menu de la page d’état du serveur ou du site :

<table style="width: 100%;"><tbody><tr><td>État du serveur</td><td>État du site</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/nav_status_multi_site_serveradmin.png" alt="Un menu comportant les options Accueil, Explorer, Favoris, Vues récentes, Utilisateurs, Groupes, Programmations, Tâches, État du serveur et Paramètres."></td><td><img src="https://help.tableau.com/current/blueprint/fr-ca/Img/nav_status_multi_site_serveradmin01.png" alt="Un menu comportant les options Accueil, Explorer, Favoris, Vues récentes, Utilisateurs, Groupes, Programmations, Tâches, État du serveur et Paramètres."></td></tr></tbody></table>

De brèves descriptions des vues administratives par défaut du site sont présentées ci-dessous. Les administrateurs de site doivent consulter ces vues chaque semaine pour comprendre le comportement des utilisateurs.

- Trafic vers les vues : Utilisation et utilisateurs des vues publiées. Compare le trafic à la taille de public attendue. ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview_serveract.htm))
- Trafic vers les sources de données : Utilisation et utilisateurs des sources de données publiées. Compare le trafic à la taille de public attendue. ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview_datasources.htm))
- Trafic vers les sources de données connectées à Tableau Bridge : ([Tableau Cloud](https://help.tableau.com/current/online/fr-ca/adminview_bridge_datasources.htm))
- Actions par tous les utilisateurs : Actions de tous les utilisateurs permettant de mesurer l’activité du site. ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview_users_all.htm))
- Actions par un utilisateur spécifique : Actions d’un utilisateur spécifique, notamment les éléments utilisés. ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview_user.htm))
- Actions récentes des utilisateurs : Actions récentes des utilisateurs, notamment l’heure de la dernière action et le temps d’inactivité. ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview_users_recent.htm))
- Tâches en arrière-plan pour les extraits : Information sur les tâches terminées, en attente et qui ont échoué relativement aux extraits, dont de l’information détaillée sur les raisons des erreurs qui sont survenues. ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/adminview_backgrnd.htm))
- Extraits Tableau Bridge : ([Tableau Cloud](https://help.tableau.com/current/online/fr-ca/adminview_bridge_extract.htm))
- Tâches en arrière-plan pour les non-extraits : Information sur les tâches en arrière-plan terminées, en attente et qui ont échoué qui ne sont pas associées à des extraits, dont de l’information détaillée sur les raisons des erreurs qui sont survenues. ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/adminview_backgrnd_nonextract.htm))
- Statistiques des temps de chargement : Temps de chargement des vues et historique des performances. ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview_stats_load_time.htm))
- Statistiques d’utilisation de l’espace : Espace utilisé par les classeurs et les sources de données publiées, notamment les extraits et les connexions en direct. ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/adminview_space.htm))
- Contenu obsolète : ([Tableau Server](https://help.tableau.com/current/server/fr-ca/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/adminview-stale-content.htm))

Les vues administratives personnalisées sont utiles pour analyser plus en détail le comportement des utilisateurs et les KPI propres à votre entreprise. L’administrateur de Tableau Server extrait et publie le classeur des vues administratives par défaut et les sources de données, afin que d’autres personnes puissent les utiliser pour mieux comprendre les données, le contenu et les comportements des utilisateurs.

Les responsables de projet et les utilisateurs qui gèrent du contenu (sans être pleinement administrateurs) doivent pouvoir observer et mesurer l’utilisation de ce contenu. Une fois le classeur des vues administratives par défaut publié, les administrateurs de Tableau Server et de site peuvent définir des [alertes basées sur les données](https://help.tableau.com/current/pro/desktop/fr-ca/data_alerts.htm) pour déterminer quelles sont les vues ayant de longues durées de chargement ou les classeurs et les sources de données dépassant la limite de taille attendue. Ainsi, si vous limitez la taille des extraits à 1 Go, une alerte s’affiche dans la vue Statistiques d’utilisation de l’espace pour chaque extrait dépassant 1 Go. De plus, vous trouverez des sources de données conçues par la communauté, connues sous le nom de [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights), que vous pouvez télécharger sur GitHub.

Voici la liste des sources de données Tableau Server Insights :

- Tâches en arrièe-plan TS : utilisée principalement pour analyser les tâches d’actualisation d’extrait et d’abonnement qui sont exécutées dans les processus du gestionnaire de processus en arrière-plan.
- Contenu TS : données générales résumées sur chaque vue, classeur et source de données publiée sur Tableau Server.
- Connexions de données TS : relient les classeurs et les sources de données publiées à leurs connexions de données sous-jacentes. Utiles pour répondre à des questions comme : « Quels classeurs se connectent à quelle source de données? » et « À quelles bases de données se connectent-elles ensuite? »
- Événements TS : base de données principale pour la vérification, montrant les événements se produisant sur Tableau Server, comme la connexion d’utilisateurs, l’accès aux vues, la publication de contenu, etc.
- Utilisateurs TS : données regroupées sur l’activité des utilisateurs.
- Requêtes Web TS : requêtes effectuées par le composant de serveur Web de Tableau Server. Utile pour comprendre les interactions des utilisateurs avec les visualisations et pour surveiller les performances.

Les administrateurs de site Tableau Cloud créent le projet et les sources de données Admin Insights. En premier lieu, seuls les administrateurs de site peuvent accéder à ce projet et à son contenu. Les administrateurs de site Tableau Cloud doivent identifier les personnes pour lesquelles ces données sont les plus utiles et les autoriser à accéder au projet. Voici la liste des sources de données Admin Insights de Tableau Cloud :

- Événements TS : base de données principale pour la vérification, montrant les événements comme la connexion d’utilisateurs, l’accès aux vues, la publication de contenu, etc.
- Utilisateurs TS : données regroupées sur l’activité des utilisateurs.