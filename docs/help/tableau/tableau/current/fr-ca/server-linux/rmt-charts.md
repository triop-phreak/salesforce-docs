---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d8d3299149f4c504607ad4a59fd670a3f3aff217d7585dd7b44c67e3c6491ba
title: Surveiller les performances de Tableau Server avec l’outil Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35eac49829e28f214aeb466cd45d8852917fa9a2d72edcb4cfd72d676c3b7fe5
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Surveiller les performances de Tableau Server avec l’outil Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool facilite la détection et la résolution des problèmes de santé et de performances dans vos environnements Tableau Server. Une instance de Resource Monitoring Tool peut fournir une interface unifiée unique permettant aux administrateurs de surveiller plusieurs serveurs Tableau Server.

Resource Monitoring Tool se compose de deux composants :

- Agent, qui collecte l’utilisation des ressources et l’enregistrement des performances des interactions sur Tableau Server.
- Serveur RMT, qui regroupe et affiche ces données de performances sous forme de graphiques sur une interface Web.

Le Resource Monitoring Tool peut ne pas être en mesure de fournir des informations pour les processus Tableau Server qui sont externes :

- Référentiel externe : l’état du processus n’est pas surveillé et n’est pas inclus dans les graphiques
- Magasin de fichiers externe : l’état du processus n’est pas surveillé et les informations sur la taille du fichier d’extraction ne sont pas suivies. L’échec de l’extraction et le temps nécessaire pour terminer sont toujours disponibles.
- Passerelle externe : l’état du processus n’est pas surveillé et n’est pas inclus dans les graphiques.

## Graphiques prédéfinis

L’interface Web du serveur RMT comporte des tableaux de bord et des graphiques intégrés qui peuvent être utilisés pour identifier les goulots d’étranglement et les problèmes de performances. Ces graphiques et mesures intégrés se trouvent sur les pages **Performances**, **Activités** et **Contenu**. Vous pouvez également configurer des alertes (appelées **incidents**) pour signaler des valeurs aberrantes ou des comportements inhabituels en fonction de seuils que vous configurez.

Voici une liste complète des capacités que Resource Monitoring Tool vous propose de vous aider à surveiller votre Tableau Server :

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Fonctionnalité</th><th>Composant</th><th>Où le trouver sur le serveur RMT</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-incidents-index-incidents.htm">Configuration des incidents/alertes</a></td><td><ul><li>Ressources matérielles au niveau du nœud et du processus Tableau Server.</li><li>Durée de chargement de la vue.</li><li>Durée de requête.</li><li>Événements d’arrêt de nœud Tableau Server.</li></ul></td><td><p><b>Admin</b> -&gt; <b>Environnements</b> -&gt; <b>Modifier l’environnement</b> -&gt; onglet <b>Incidents</b> ou <b>Notifications</b>.</p><ul><li><p>Utilisez l’onglet <b>Incidents</b> pour configurer les seuils d’incidents.</p></li><li>Utilisez l’onglet <b>Notifications</b> pour configurer quand et comment vous souhaitez recevoir des notifications.</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-performance-charts.htm">Ressources matérielles</a></td><td><ul><li>Unité centrale de traitement</li><li>Mémoire</li><li>Disque</li><li>Réseau</li></ul></td><td><p>Pour une vue de haut niveau, allez dans <b>Performances</b> -&gt; <b>Sélectionner un environnement</b> -&gt; <b>Environnement</b></p><p>Pour une vue plus détaillée, allez dans <b>Performances</b> -&gt; <b>Sélectionner un environnement</b> -&gt; <b>Serveurs</b></p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-ca/rmt-performance-charts.htm">Utilisation de Tableau&nbsp;Server</a></td><td><ul><li>Utilisateurs simultanés</li><li>Temps de chargement des vues agrégées sur le serveur</li><li>Tâches en arrière-plan<ul><li>Durée, état et erreurs détaillées pour les tâches ayant échoué.</li><li>Extraits de journal pour les tâches ayant échoué.</li></ul></li><li>Détails de la requête<ul><li>Durée, état et texte de la requête pour les requêtes longues ou coûteuses.</li></ul></li><li>Informations de journal pour&nbsp;:<ul><li>Temps de chargement des vues individuelles.</li><li>Informations sur les sessions VizQL.</li><li>Durée des événements lors du chargement des vues.</li><li>Texte de la requête, temps de chargement et nombre de lignes renvoyées</li><li>Tâches en arrière-plan et durées d’exécution.</li></ul></li></ul></td><td><p>La plupart de ces informations se trouvent dans l’onglet <b>Environnement</b> du tableau de bord des performances.</p><p><b>Performance</b>s -&gt; <b>Sélectionner l’environnement</b> -&gt; <b>Environnement</b></p><p>Pour voir les détails de la requête, accédez à <b>Activité</b> -&gt; <b>Requêtes de données</b> et sélectionnez une requête pour plus de détails.</p><p>Pour voir les informations du journal, accédez à <b>Activité</b> -&gt; et faites une sélection dans la liste pour voir plus de détails.</p></td></tr></tbody></table>

## Graphiques personnalisés

Vous pouvez également télécharger les données utilisées pour créer les graphiques prédéfinis et les explorer plus en détail dans Tableau. Pour plus d’informations, consultez [Explorer les données de surveillance à l’aide des fichiers de source de données Tableau](https://help.tableau.com/current/server-linux/fr-ca/rmt-tds-files.htm).

## Qui peut le faire?

N’importe quel utilisateur de l’outil Resource Monitoring Tool peut afficher les graphiques.

## Autres articles de cette section