---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b0d445d55c6cb8b69977ad8d6bc5bfbd17ea16620443db0e48f347a7d21ba58
title: Utiliser Admin Insights pour créer des vues personnalisées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/adminview_insights.md
canonical_url: https://help.tableau.com/current/online/fr-ca/adminview_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 068dbb62441b026aa8727216533f11bdb017b1ab01a69206f8e5dc6e799d2b08
description: Use Admin Insights curated data sources and workbook to build custom views about your Tableau Cloud site.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utiliser Admin Insights pour créer des vues personnalisées

En tant qu’administrateur, vous pouvez mieux visualiser votre déploiement Tableau Cloud en utilisant Admin Insights.

Admin Insights est un projet spécifique à Tableau Cloud est pré-rempli avec des sources de données soigneusement sélectionnées et un classeur prédéfini des données de votre site. En utilisant les ressources mises à votre disposition par le projet Admin Insights, vous pouvez créer des vues personnalisées qui vous aideront à répondre à des questions courantes sur votre site.

Par exemple :

- Quel est le taux d’adoption de Tableau Cloud dans mon entreprise?
- Quelles sont les tendances courantes du déploiement de site?
- Quel est le contenu populaire?
- Que font mes utilisateurs?
- Comment les licences doivent-elles être allouées?

## Connexion aux données Admin Insights

Si vous êtes un administrateur de site, ou qu’un accès au projet Admin Insights vous a été accordé, vous pouvez accéder aux sources de données Admin Insights directement depuis Tableau Cloud à l’aide de la création Web ou de Tableau Desktop.

**Depuis Tableau Cloud**

1. Connectez-vous à Tableau Cloud et accédez au projet Admin Insights.
2. Sélectionnez Créer > Classeur et sélectionnez l’une des sources de données pour démarrer.

**Depuis Tableau Desktop**

1. Ouvrez Tableau Desktop, et sous Connexion, sélectionnez Tableau Server.
    
    **Remarque :** Si vous n’êtes pas déjà connecté à Tableau Cloud, dans la boîte de dialogue Se connecter à Tableau Server, cliquez sur le lien hypertexte Tableau Cloud. Entrez vos identifiants Tableau Cloud, puis cliquez sur Se connecter.
2. Dans la zone de recherche, saisissez le nom de la source de données que vous recherchez.
3. Sélectionnez une source de données et cliquez sur Connexion pour commencer votre analyse.

## Commencer à créer des vues personnalisées

Pour déterminer votre approche de l’analyse des métriques de sites et d’utilisateurs, considérez certaines des questions suivantes que les entreprises se posent fréquemment :

- Quelles sont les vues ou les sources de données les plus populaires?
- Quels sont les utilisateurs les plus actifs (qui sont les utilisateurs avancés)?
- Quelles sont les tâches les plus fréquentes exécutées sur le site?
- Quel est le nombre de licences utilisées?
- Qui ne s’est pas connecté au site depuis plus de 90 jours?

### Explorer le classeur prédéfini

Pour vous aider à répondre aux questions précédentes (et à bien d’autres encore), consultez le classeur prédéfini, le Starter Admin Insights, pour voir quel type d’information exploitable il peut vous fournir. Le classeur sert de modèle à partir duquel créer des tableaux de bord et classeurs plus approfondis et capables de répondre à des questions spécifiques au déploiement de votre site ou à votre entreprise.

Depuis octobre 2024, des versions localisées du classeur Admin Insights Starter sont disponibles en tant qu’accélérateurs sur [Tableau Exchange](https://exchange.tableau.com/search?q=admin+insights+starter).

![Un tableau de bord contenant des données sur les utilisateurs, l’activité de connexion, le trafic et l’adoption de modèles d’administration.](/tableau/current/fr-ca/online/fr-ca/Img/insights_workbook.png)

**Cible de saisie :** Surveiller l’activité du site  
**Source de données :** Utilisateurs TS

Utilisez ce tableau de bord pour explorer l’activité de haut niveau du site par rôle utilisateur.

Ce tableau de bord montre quelques façons possibles d’analyser le fichier journal et les métriques d’activité de votre site. Admin Insights capture jusqu’à 90 jours de données par défaut et 365 jours au maximum avec une licence [Advanced Management](https://help.tableau.com/current/online/fr-ca/itm_intro.htm). Les dates de « Dernière publication » et de « Dernier accès » peuvent remonter à la date de création du site, sauf pour les champs suivants :

- last\_datasource\_access\_date
- last\_datasource\_publish\_date
- last\_view\_access\_date
- last\_workbook\_publish\_date
- web\_authoring\_last\_access\_date

**Faire plus avec ce tableau de bord :**

- Modifiez le « Seuil d’inactivité » (jaune par défaut) à l’aide de la commande de paramètre dans le coin supérieur droit.
- Créez des actions d’URL envoyant des courriels aux utilisateurs en fonction de leur type d’activité. Par exemple, envoyez un courriel aux utilisateurs qui ne se sont pas connectés au site, n’ont pas accédé au contenu ou n’ont pas publié de contenu au cours des 90 derniers jours.
- Créez des vues supplémentaires pour ce tableau de bord qui compare les 90 derniers jours (par défaut) d’activité (connexion, accès ou publication) aux 30 derniers jours, 60 jours et tous les jours.

**Cible :** Appartenance à un groupe et octroi de licences  
**Source de données :** Groupes, événements TS, utilisateurs TS

Le tableau de bord vous indique le nombre de groupes et d’utilisateurs regroupés sur le site. Utilisez les filtres ou cliquez sur une ligne ou un repère dans la feuille de calcul Répartition par groupe pour sélectionner un groupe. Une fois qu’un groupe unique est sélectionné, vous pouvez consulter les détails relatifs à l’appartenance et à l’octroi de licences.

Le tableau de bord vous montre les types d’information suivants :

- Appartenance à un groupe : Nombre de groupes et d’utilisateurs regroupés sur le site
- Consommation de licence : Pourcentage de groupes utilisant des licences lors de la connexion
- Rôles sur le site et type de licence : Quels utilisateurs sont membres du groupe et quel rôle sur le site leur est attribué

**Faire plus avec ce tableau de bord :** Sélectionnez un utilisateur dans la feuille de calcul des membres pour envoyer un courriel à tous les membres du groupe.

**Cible de saisie :** Activité de connexion  
**Se connecte à :** Événements TS (principal), Utilisateurs TS (secondaire)

Utilisez ce tableau de bord pour explorer les tendances en matière de connexion.

En utilisant le sélecteur « Sélectionner des événements ou des acteurs distincts » à gauche, vous pouvez voir l’activité de connexion hebdomadaire, quotidienne et horaire de votre site. Étant donné qu’il existe deux sources de données derrière ce tableau de bord, vous pouvez voir les connexions de tous les utilisateurs, pas seulement les utilisateurs avec une activité de connexion récente.

**Faire plus avec ce tableau de bord :** Dupliquez le tableau de bord et conservez uniquement la « répartition des connexions utilisateur ». Modifiez ensuite le filtre de « Date de la dernière connexion » sur valeur nulle pour voir la liste des utilisateurs qui ne se sont jamais connectés sur le site. Vous pouvez également leur envoyer un courriel en fonction du type d’action que vous attendez des utilisateurs.

**Cible de saisie :** Accès au contenu et utilisation  
**Se connecte à :** Événements TS

L’information contenue dans les tableaux de bord vous montre les types d’information suivants :

- Afficher l’activité d’accès : indique quand une vue a été consultée et par qui.
- Activité d’accès aux sources de données : indique quand 1) une source de données publiée a été connectée à travers la création Web ou Tableau Desktop ou 2) un utilisateur a consulté ou publié un classeur utilisant la source de données publiée.
- Activité de publication de classeurs : indique quand un classeur a été publié et par qui.
- Activité de publication de sources de données : indique quand une source de données publiée a été publiée et par qui.

**Faire plus avec ce tableau de bord :** Utilisez le sélecteur « Nom du projet » dans le coin supérieur droit, sélectionnez un projet sur votre site à filtrer. Ce filtre affecte toutes les feuilles du Starter Admin Insights.

**Cible :** Utilisation du contenu et espace disque  
**Connexion :** Contenu du site, événements TS

Le tableau de bord vous montre les types d’information suivants :

- Utilisation de l’espace disque par activité : quantité d’espace utilisée par le contenu obsolète et le contenu considéré comme actif - contenu consulté dans un délai inférieur au seuil d’obsolescence.
- Espace utilisé par élément : Quantité d’espace utilisée par le contenu du site. L’axe des x affiche le nombre de jours écoulés depuis la dernière consultation du contenu, tandis que l’axe des y indique la taille.
- Espace utilisé par le contenu obsolète et inutilisé : espace total utilisé par le contenu obsolète et inutilisé. Vous pouvez utiliser cette information pour savoir quel contenu est le plus obsolète ou prend le plus d’espace.

**Faire plus avec ce tableau de bord :**

- Utilisez le seuil d’inactivité pour déterminer combien de temps le contenu peut rester inutilisé avant d’être considéré comme obsolète. La modification de cette valeur permet de filtrer les éléments de contenu qui n’atteignent pas le seuil établi.
- Utilisez le sélecteur de nom de projet pour filtrer le contenu par projet. Ce filtre affecte toutes les feuilles du Starter Admin Insights.
- Pour maintenir un site propre, supprimez le contenu qui n’est plus utilisé. En cas de doute, sélectionnez un élément à envoyer par courriel au propriétaire du contenu avant de le supprimer.

**Cible :** Propriété du contenu et espace disque  
**Connexion :** Contenu du site, événements TS

Le tableau de bord vous montre les types d’information suivants :

- Capacité du site : Quantité d’espace utilisée par rapport à la capacité totale du site.
- Utilisation de l’espace par projet : Quantité d’espace utilisée par les projets de niveau supérieur. La sélection d’un projet filtre les autres feuilles de calcul de manière à afficher les éléments de contenu, la taille et les détails relatifs à la propriété.
- Utilisation de l’espace par élément : Quantité d’espace utilisée par les éléments de contenu, tels que les classeurs, les sources de données, les flux et les connexions virtuelles.
- Utilisation de l’espace par utilisateur : Vérifiez l’espace utilisé par les propriétaires de contenu et déterminez si des groupes ou des utilisateurs dépassent l’espace qui leur est attribué.

**Faire plus avec ce tableau de bord :** 

- Utilisez le sélecteur de nom de projet pour filtrer le contenu par projet. Ce filtre affecte toutes les feuilles du Starter Admin Insights.
- Sélectionnez un élément ou un utilisateur à envoyer par courriel et clarifiez l’utilisation du contenu.

**Objectif :** Performances des tableaux de bord  
**Connexion à :** Temps de chargement des visualisations

Le tableau de bord vous montre les types d’information suivants :

- Indicateurs de succès : Consultez le temps de chargement moyen des tableaux de bord, le nombre total de requêtes et le nombre total de propriétaires de contenu.
- Classements des performances : Les utilisateurs peuvent définir des seuils de performances pour voir le pourcentage de tableaux de bord dans chaque classement. Grâce aux classements des performances, vous pouvez repérer rapidement le contenu à améliorer.
- Nombre de requêtes : Les utilisateurs peuvent filtrer en fonction du nombre de requêtes pour identifier les contenus les plus consultés. Comprendre la fréquence de consultation du contenu peut faciliter la hiérarchisation des correctifs de performances.
- Liste des contenus : Affichez le nombre et le temps de chargement moyen des projets, des classeurs et des vues. Les utilisateurs peuvent filtrer des colonnes par nom d’élément ou l’ensemble du tableau de bord par propriétaire du classeur.

**Faire plus avec ce tableau de bord :** 

- Utilisez les classements des performances pour comprendre l’intégrité globale des tableaux de bord. Pour afficher les tableaux de bord les plus problématiques, sélectionnez le pourcentage inférieur dans chaque classement des performances pour filtrer le contenu.
- Identifiez les problèmes de performances et les tendances dans le temps. Pour collaborer sur des problèmes des performances avec les propriétaires de contenu, survolez ou sélectionnez les repères dans la colonne Vues pour afficher leur nom d’utilisateur.

### Explorer les sources de données

Vous pouvez vous connecter aux sources de données Admin Insights depuis Tableau Cloud et Tableau Desktop. La connexion directe aux sources de données vous permet d’explorer les données et de créer des tableaux de bord ou des classeurs spécifiques à votre organisation. Pour plus d’informations sur la façon de se connecter, consulter [Connexion aux données Admin Insights](#connect) dans cette rubrique.

Le tableau suivant fournit un aperçu de chaque source de données.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>Source de données</th><th>Description</th></tr><tr><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights_events.htm">Événements TS</a></td><td>La source de données Événements TS fonctionne comme une source de données d’audit principale. Elle contient des données sur les différents événements qui ont lieu sur votre site, y compris les connexions, les publications et les vues consultées.</td></tr><tr><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights_users.htm">Utilisateurs TS</a></td><td>Utilisateurs TS contient des données sur vos utilisateurs, par exemple les licences restantes, les rôles sur le site ainsi que les classeurs appartenant à un utilisateur. Utilisateurs TS inclut également les données d’activation et d’utilisation des produits pour <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep, la création Web et les fonctionnalités spécifiques aux rôles sur le site.</td></tr><tr><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights_groups.htm">Groupes</a></td><td>La source de données Groupes identifie l’appartenance à un groupe des utilisateurs sur le site.</td></tr><tr><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights_site_content.htm">Contenu du site</a></td><td>La source de données Contenu du site fournit des informations de gouvernance essentielles sur les actifs de votre site, par exemple les projets, les classeurs, les flux et les vues. Elle comprend également des informations sur Tableau Pulse.</td></tr><tr><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights_viz_load_times.htm">Temps de chargement des visualisations</a></td><td>Les temps de chargement des visualisations contiennent les informations relatives au temps de chargement des vues sur votre site pour aider les auteurs de contenu à mieux comprendre l’expérience utilisateur lors du chargement des vues.</td></tr><tr><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights_job_performance.htm">Performances des tâches</a></td><td>Les performances des tâches contiennent des événements et une information d’exécution pour les tâches en arrière-plan sur le site, tels que les actualisations d’extraits et les exécutions de flux. Elles incluent également les données d’actualisation de Tableau Bridge, notamment le nom du client Bridge, les données de regroupement et les heures de début et de fin de l’actualisation.</td></tr><tr><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights_permissions.htm">Autorisations</a></td><td>Les autorisations contiennent les autorisations effectives pour tous les utilisateurs et le contenu du site. Les administrateurs de site peuvent utiliser la source de données pour déceler les failles en matière de sécurité des autorisations et s’assurer que seuls les utilisateurs concernés peuvent accéder aux éléments de contenu.</td></tr><tr><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights_subscriptions.htm">Abonnements</a></td><td>La source de données Abonnements fournit des détails sur les abonnements du site, y compris le nom du créateur et du destinataire, l’élément de contenu, l’état de la tâche et les programmations. Elle comprend également des informations sur Tableau Pulse.</td></tr><tr><td><a href="https://help.tableau.com/current/online/fr-ca/adminview_insights_tokens.htm">Jetons</a></td><td>Les jetons contiennent des informations sur les jetons utilisateur actifs et non expirés sur le site, y compris les jetons d’accès personnels (PAT), les jetons d’actualisation et les jetons OAuth. Les administrateurs de site peuvent surveiller l’utilisation et l’expiration des jetons via la source de données, en alternant les jetons essentiels selon les besoins.</td></tr></tbody></table>

## Autres articles de cette section