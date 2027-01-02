---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 318f3ed7b2760d6d8dc3515e10f001e9be8ab8a289e20335702ed4b84b8317fe
title: Surveiller les performances de Tableau Server avec l’outil Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 171fa961fa61fbf5c36f65c5fbfc62e5282e2d48d3cc6bb6f35537891e52e36b
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Surveiller les performances de Tableau Server avec l’outil Tableau Resource Monitoring Tool

L’outil Tableau Resource Monitoring Tool facilite la détection et la résolution des problèmes d’intégrité et de performances dans vos environnements Tableau Server. Une instance de l’outil Resource Monitoring Tool peut fournir aux administrateurs une interface unifiée unique leur permettant de surveiller plusieurs serveurs Tableau.

L’outil Resource Monitoring Tool se compose de deux éléments :

- L’Agent, qui collecte les données d’utilisation des ressources et l’enregistrement des performances des interactions sur Tableau Server.
- Le Serveur RMT, qui agrège et affiche ces données de performances sous forme de graphiques dans une interface web.

Le Resource Monitoring Tool peut ne pas être en mesure de fournir des informations pour les processus Tableau Server externes :

- Référentiel externe : l’état du processus n’est pas surveillé et n’est pas inclus dans les graphiques
- Magasin de fichiers externe : l’état du processus n’est pas surveillé et les informations sur la taille du fichier d’extrait ne sont pas suivies. L’échec de l’extraction et le temps nécessaire pour terminer le processus sont toujours disponibles.
- Passerelle externe : l’état du processus n’est pas surveillé et n’est pas inclus dans les graphiques.

## Graphiques prédéfinis

L’interface Web du Serveur RMT comporte des tableaux de bord et des graphiques intégrés utiles pour identifier les goulots d’étranglement et les problèmes de performances. Ces graphiques et métriques intégrés sont disponibles dans les pages **Performances**, **Activité** et **Contenu**. Vous pouvez également configurer des alertes (appelées **incidents**) pour signaler des valeurs atypiques ou des comportements inhabituels en fonction des seuils que vous configurez.

Voici une liste complète des capacités que l’outil Resource Monitoring Tool propose pour vous aider à surveiller votre Tableau Server :

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Fonctionnalité</th><th>Composant</th><th>Où le trouver sur le Serveur RMT</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/fr-fr/rmt-incidents-index-incidents.htm">Configuration d’incidents/alertes</a></td><td><ul><li>Ressources matérielles au niveau du nœud et du processus Tableau Server.</li><li>Durée de chargement des vues.</li><li>Temps de requête.</li><li>Événements de panne de nœud Tableau Server.</li></ul></td><td><p><b>Administration</b> -&gt; <b>Environnements</b> -&gt; <b>Modifier l’environnement</b> -&gt; onglets <b>Incidents</b> ou <b>Notifications</b>.</p><ul><li><p>Utilisez l’onglet<b> Incidents</b> pour configurer les seuils d’incident.</p></li><li>Utilisez l’onglet<b> Notifications</b> pour configurer quand et comment vous souhaitez recevoir des notifications.</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-fr/rmt-performance-charts.htm">Ressources matérielles</a></td><td><ul><li>Processeur</li><li>Mémoire</li><li>Disque</li><li>Réseau</li></ul></td><td><p>Pour une vue de haut niveau, accédez à <b>Performances</b> -&gt; <b>Sélectionner un environnement</b> -&gt; <b>Environnement</b></p><p>Pour une vue plus détaillée, allez dans <b>Performances</b> -&gt; <b>Sélectionner l’environnement</b> -&gt; <b>Serveurs</b></p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/fr-fr/rmt-performance-charts.htm">Utilisation de Tableau&nbsp;Server</a></td><td><ul><li>Utilisateurs simultanés</li><li>Temps de chargement des vues agrégées sur le serveur</li><li>Tâches d’arrière-plan<ul><li>Durée, état et erreurs détaillées des tâches ayant échoué.</li><li>Snippets de journaux pour les tâches ayant échoué.</li></ul></li><li>Détails de la requête<ul><li>Durée, état et texte de la requête pour les requêtes longues ou coûteuses.</li></ul></li><li>Informations de journaux pour&nbsp;:<ul><li>Temps de chargement des vues individuelles.</li><li>Informations de session VizQL.</li><li>Durée des événements pendant le chargement des vues.</li><li>Texte de la requête, temps de chargement et nombre de lignes renvoyées</li><li>Tâches d’arrière-plan et temps d’exécution.</li></ul></li></ul></td><td><p>La plupart de ces informations se trouvent dans l’onglet <b>Environnement</b> du tableau de bord Performances.</p><p><b>Performances</b> -&gt; <b>Sélectionner l’environnement</b> -&gt; <b>Environnement</b></p><p>Pour voir les détails de la requête, accédez à <b>Activité</b> -&gt; <b>Requêtes de données</b> et sélectionnez une requête pour plus de détails.</p><p>Pour voir les informations du journal, accédez à <b>Activité</b> -&gt; et faites une sélection dans la liste pour voir plus de détails.</p></td></tr></tbody></table>

## Graphiques personnalisés

Vous pouvez également télécharger les données utilisées pour créer les graphiques prédéfinis et les explorer plus en profondeur dans Tableau. Pour plus d’informations, consultez [Explorer les données de surveillance à l’aide des fichiers de source de données Tableau](https://help.tableau.com/current/server-linux/fr-fr/rmt-tds-files.htm).

## Qui peut le faire ?

N’importe quel utilisateur de l’outil Resource Monitoring Tool peut afficher les graphiques.

## Autres articles de cette section