---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42600925339c9611f5f9f0c1533e9b4b59c8c2f3f1065d146ea68f61e99ed581
title: Résoudre les problèmes d’absence de données de performances matérielles
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/rmt-troubleshoot-missing-hardware-perf-data.md
canonical_url: https://help.tableau.com/current/server/fr-ca/rmt-troubleshoot-missing-hardware-perf-data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3baf7a104d3e49e42828dddac443661ed51314bd4f0f5f603bba1e3a0f3941d
description: Troubleshoot missing hardware performance data in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes d’absence de données de performances matérielles

L’utilisation du processeur (unité centrale de traitement), l’utilisation de la mémoire, la file d’attente des disques et les statistiques de performance du réseau sont considérées comme des données de performances matérielles dans le Resource Monitoring Tool de Tableau. Les emplacements les plus communs pour voir ces données sont :

- Sur le tableau de bord **Environment Overview** dans les graphiques de performances et de processus Tableau
- Sur le tableau de bord **Servers**

Ces données sont rapportées en temps quasi réel par les processus de l’agent Resource Monitoring Tool s’exécutant sur chacune de vos machines Tableau Server.

Si ces graphiques ne présentent aucune donnée pendant une période prolongée, cela peut être dû aux raisons suivantes :

1. La licence de Tableau Server n’est pas correcte. Cela peut être dû à l'absence de fonctionnalités d’Advanced Management. Assurez-vous que Tableau Server dispose de la licence requise. Pour plus d’informations sur Advanced Management, consultez [À propos de Tableau Advanced Management sur Tableau Server](https://help.tableau.com/current/server/fr-ca/itm_intro.htm).
2. Problèmes de connectivité entre l’agent et Tableau Server. Suivez les étapes ci-dessous pour dépanner et isoler ces problèmes.

## Étape 1 : Vérifier l’état de la connexion de l’Agent

Tout d’abord, vérifiez que les Agents sont actuellement connectés à l’outil Resource Monitoring Tool. Les Agents envoient régulièrement un message de pulsation au Serveur RMT pour indiquer l’état de leur connexion.

1. Connectez-vous à Resource Monitoring Tool en tant qu’administrateur.
2. Accédez à la page **Admin** > **Environments**.
3. Cliquez sur le lien Modifier pour l’environnement auquel il manque des données de performances.
4. Localisez la liste **Servers** et assurez-vous que chaque serveur affiche le service de l’Agent comme **Connected**. Vous pouvez survoler l’état **Connected** pour connaître l’horodatage de la date de réception du dernier message de pulsation.

## Étape 2 : S’assurer que l’agent est en cours d’exécution

Si l’agent s’affiche comme **Disconnected** dans l’outil Resource Monitoring Tool, il se peut que le service Windows de l’agent ne soit pas en cours d’exécution.

1. Connectez-vous à la machine sur laquelle l’agent est en cours d’exécution.
2. Assurez-vous que le service Windows de l’Agent Tableau Resource Monitoring Tool est en cours d’exécution.

## Étape 3 : S’assurer que l’Agent est configuré correctement

Si l’agent s’affiche comme **Disconnected** dans l’outil Resource Monitoring Tool, mais que le service est en cours d’exécution, il se peut que l’agent ne puisse pas accéder à la file d’attente des messages de l’outil Resource Monitoring Tool.

1. Connectez-vous à la machine sur laquelle l’agent est en cours d’exécution.
2. Accédez au dossier d’installation de l’agent. Par exemple : %Program Files\\Tableau\\Tableau Resource Monitoring Tool\\agent
3. Exécutez la commande _rmtadmin status_.

La commande _rmtadmin status_ testera la connectivité de l’Agent à la file d’attente des messages et au serveur principal de l’outil Resource Monitoring Tool du Serveur RMT.

## Étape 4 : Redémarrer le serveur

Dans certains cas, l’agent peut être en cours d’exécution et tous les indicateurs d’état indiquent le succès, mais l’agent continue à ne pas envoyer de données de performances matérielles. Il s’agit d’un problème connu qui peut résulter d’erreurs temporaires de connectivité entre l’Agent et la file d’attente des messages. Par exemple, lors du redémarrage du serveur de file d’attente des messages ou lors de brèves interruptions du réseau.

Pour vous assurer que ce n’est pas le cas, redémarrez l’Agent et attendez quelques minutes pour vous assurer que les données de performances fonctionnent à nouveau.

1. Connectez-vous à la machine sur laquelle l’Agent est en cours d’exécution.
2. Redémarrez le service Windows de l’Agent Tableau Resource Monitoring Tool.
3. Assurez-vous que le service démarre avec succès.
4. Attendez au moins 10 minutes, puis connectez-vous à Resource Monitoring Tool et vérifiez le tableau de bord des serveurs pour voir si des données de performances matérielles ont été reçues.

## Étape 5 : Vérifier la configuration du compte d’exécution

Assurez-vous que les comptes d’exécution des agents sont configurés pour utiliser le même compte d’exécution que celui utilisé par Tableau Server pour se connecter à Tableau Server et obtenir les données de performances et d’unité centrale de traitement. Il doit s’agir du même compte avec lequel Tableau Server est configuré. Assurez-vous que ce compte dispose des autorisations nécessaires pour accéder aux journaux de Tableau Server.

## Étape 6 : Contacter l’assistance

Si, après avoir suivi les étapes ci-dessus, le problème n’est toujours pas résolu, veuillez contacter l’assistance.

L’équipe d’assistance aura besoin d’une copie des fichiers journaux Resource Monitoring Tool du Serveur RMT et de chacun des agents rencontrant des problèmes de connexion. Pour plus d’informations sur la collecte des fichiers journaux et leur envoi au service clientèle de Tableau, consultez [Envoi de fichiers journaux au service client de Tableau](https://help.tableau.com/current/server/fr-ca/rmt-admin-logs.htm#SendingLogs).

## Qui peut le faire?

Administrateurs Resource Monitoring Tool.