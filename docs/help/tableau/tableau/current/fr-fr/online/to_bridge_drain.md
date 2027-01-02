---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b249449562ccd90fb58ff2e8c989e7383ff953490f11cf6f641afbd226fc832d
title: Vidage d’un client Bridge Linux avant arrêt
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eae851065a492096c3d68716061049dfcda7c09874507fc3cbe262dd98a4c606
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Vidage d’un client Bridge Linux avant arrêt

Lorsque vous exécutez Tableau Bridge sur Linux dans des conteneurs ou des clusters, utilisez la fonctionnalité de vidage pour terminer les actualisations d’extraits en cours avant d’arrêter le client.

Le vidage est facultatif. Activez-le dans la configuration du client Bridge. Lorsque le vidage est activé, l’arrêt en douceur du conteneur indique au client de terminer les tâches d’extrait de source de données publiée en cours, puis de s’arrêter, dans la limite du délai que vous avez défini. Un arrêt forcé (par exemple, `docker kill` ou `SIGKILL`) n’entraîne pas de vidage, mais arrête immédiatement le processus.

Lorsque le vidage est activé et que vous exécutez une commande d’arrêt en douceur, le client passe à l’état de vidage et cesse immédiatement d’accepter, de mettre en file d’attente ou de planifier toute nouvelle tâche d’actualisation d’extrait. Le client continue de traiter toutes les actualisations d’extraits de sources de données publiées qui sont actuellement en cours ou déjà dans la file d’attente. Si toutes les actualisations en cours d’exécution et en file d’attente se terminent avant l’expiration du délai, le processus Bridge prend fin immédiatement. Si le délai d’expiration est atteint en premier, Bridge cesse d’attendre et se ferme. Les actualisations qui étaient encore en cours à ce moment-là ne se terminent pas et Tableau Cloud les affiche comme ayant échoué afin que vous puissiez les relancer. Pour éviter les actualisations incomplètes lors de l’arrêt, définissez un délai d’expiration plus long que votre actualisation habituelle la plus longue.

Pour des informations générales sur la gestion des clients et des pools Bridge, consultez [Gérer les pools](https://help.tableau.com/current/online/fr-fr/to_bridge_manage.htm). Pour les problèmes liés au client, consultez [Résoudre les problèmes du client Tableau Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_troubleshoot.htm).

## Conditions préalables

Le vidage d’un client Linux Bridge nécessite les conditions suivantes :

- Exécuter le client Bridge Linux sur l’ordinateur ou l’image du conteneur.
- Disposer d’un accès en écriture au fichier de configuration JSON du client (`TabBridgeClientConfiguration.txt`, qui se trouve dans le dossier Configuration du client).
- Arrêter le conteneur ou le pod via votre moteur d’exécution de conteneurs ou votre orchestrateur (par exemple, `docker stop`, `podman stop`, ou la suppression ou la réduction d’échelle d’un pod Kubernetes).
- Configurer un délai d’arrêt du conteneur (délai de grâce) supérieur au délai de vidage que vous avez défini. Il est recommandé de dépasser de quelques minutes le délai d’expiration du vidage pour éviter l’interruption des actualisations. Si la période de grâce est inférieure à `drainingTimeOutInSeconds`, l’environnement d’exécution force l’arrêt du conteneur avant la fin du vidage et toutes les actualisations en cours sont annulées.

## Drainage du client

### Étape 1 : Activer le vidage et définir un délai d’expiration

1. Ouvrez le fichier de configuration du client Bridge Linux (`TabBridgeClientConfiguration.txt`) pour votre déploiement.
2. Ajoutez ou modifiez un objet `drainingSettings`.
    
    - Définissez sur `enableDraining` sur `true`.
    - Définissez `drainingTimeOutInSeconds` sur la durée maximale en secondes que le client peut consacrer au vidage avant de quitter. Les valeurs autorisées vont de 60 à 14 400 (de 1 minute à 4 heures). Les valeurs inférieures à 60 secondes sont automatiquement ajustées à 60 secondes. Les valeurs supérieures à 14 400 secondes (4 heures) sont automatiquement ajustées à 14 400 secondes. Un avertissement est enregistré lorsque cet ajustement se produit.
3. Enregistrez le fichier.
4. Redémarrez ou redéployez le client Bridge.

Exemple

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

Valeur par défaut lorsque la fonctionnalité n’est pas configurée :

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">Paramètre</th><th style="font-weight: bold;">Par défaut</th></tr><tr><td><code>enableDraining</code></td><td>false (vidage désactivé)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1&nbsp;800 (30&nbsp;minutes)</td></tr></tbody></table>

### Étape 2 : Arrêter le client pour commencer le vidage

Le vidage commence lorsque le processus Bridge reçoit un signal `SIGTERM` ou `SIGINT`. Des commandes telles que `docker stop`, `podman stop` et la suppression de pods Kubernetes envoient `SIGTERM` pour vous. Si vous exécutez Bridge directement sur un hôte plutôt que dans un conteneur, envoyez `SIGTERM` directement au processus Bridge pour déclencher le vidage.

**Remarque :** les arrêts forcés (tels que `docker kill`, `kill -9` ou la définition d’un délai de grâce de `0`) envoient un signal `SIGKILL`. `SIGKILL` ne peut pas être géré par l’application, ce qui contourne le vidage et annule immédiatement les actualisations d’extrait en cours.

Les délais de grâce par défaut de l’orchestrateur sont courts. Vous devez donc les augmenter explicitement pour qu’ils dépassent votre délai `drainingTimeOutInSeconds`. Il est recommandé d’ajouter quelques minutes pour permettre un arrêt propre après la fin de la dernière tâche :

- **Docker** ou **Podman** : transmettez l’indicateur `--time <seconds>` (la valeur par défaut est de 10 secondes).
- **Kubernetes** : définissez `terminationGracePeriodSeconds` dans la spécification du pod (la valeur par défaut est de 30 secondes).

### Étape 3 : Vérifier l’exécution du vidage

Pour vérifier que le vidage a réussi, utilisez l’une des méthodes suivantes :

- **Journaux du client** : recherchez les entrées suivantes dans la sortie du journal `TabBridgeClientConfiguration.txt`  :
    
    - `enableDraining=true; beginning graceful drain` : confirme que le vidage a commencé. Si vous voyez `enableDraining=false` à la place, le paramètre n’a pas été appliqué et Bridge s’est arrêté immédiatement sans vidage.
    - `BridgeDrainMetrics: outcome=natural` : indique que chaque tâche s’est terminée avant l’expiration du délai et que le processus s’est arrêté normalement.
    - `BridgeDrainMetrics: outcome=wait_elapsed` : indique que le délai d’expiration a été atteint avant la fin de tous les travaux. Toutes les actualisations encore en cours à ce moment-là ne se sont pas terminées.
    
    Recherchez également les avertissements enregistrés relatifs aux ajustements automatiques du délai d’expiration si votre valeur configurée pour `drainingTimeOutInSeconds` était en dehors de la plage autorisée.
- **État de Bridge** : consultez la page Travaux ou Extraits Bridge dans Tableau Cloud pour vérifier que les travaux en cours se sont terminés avant l’arrêt du client. Les travaux qui ne se sont pas terminés avant la fermeture apparaissent comme ayant échoué et peuvent être réexécutés manuellement.

Pour résoudre les problèmes de vidage, consultez [Résolution des problèmes de vidage](https://help.tableau.com/current/online/fr-fr/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues).