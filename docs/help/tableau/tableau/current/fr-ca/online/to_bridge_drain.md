---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 498a8d40240ee6d1342b4216563da95f85ed1c87cd58cdbc0802c96333c94bf5
title: Vider un client Bridge Linux avant l’arrêt
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/fr-ca/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4e5f9937aac51a241377242f2066bcae4bf5c12826134650d6d214a35c33c48
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Vider un client Bridge Linux avant l’arrêt

Lorsque vous exécutez Tableau Bridge sous Linux dans des conteneurs ou des groupements, utilisez la fonctionnalité de vidage pour terminer les actualisations d’extrait actives avant d’arrêter le client.

Le vidage est facultatif. Activez-le dans la configuration du client Bridge. Lorsque le vidage est activé, l’arrêt progressif du conteneur indique au client de terminer les travaux en cours d’extraits de sources de données publiées, puis de s’arrêter, sans dépasser le délai que vous fixez. Un arrêt forcé (par exemple, `docker kill` ou un signal `SIGKILL`) ne déclenche pas le vidage. Il arrête le processus immédiatement.

Lorsque le vidage est activé et que vous lancez une commande d’arrêt progressif, le client passe à l’état de vidage et cesse immédiatement d’accepter, de mettre en file d’attente ou de programmer toute nouvelle tâche d’actualisation d’extrait. Le client continue de traiter toutes les actualisations d’extrait de sources de données publiées déjà en cours ou en file d’attente. Si toutes les actualisations en cours et en file d’attente se terminent avant l’expiration du délai, le processus Bridge s’arrête immédiatement. Si le délai expire avant la fin des actualisations, Bridge cesse d’attendre et s’arrête. Les actualisations encore en cours à ce stade sont interrompues, et Tableau Cloud indique qu’elles ont échoué, ce qui vous permet de les relancer. Pour ne pas interrompre les actualisations à l’arrêt, prévoyez un délai plus long que celui de votre actualisation type la plus longue.

Pour des informations générales sur la gestion des clients et des pools Bridge, consultez [Gérer les pools](https://help.tableau.com/current/online/fr-ca/to_bridge_manage.htm). Pour les problèmes du client, consultez [Résoudre les problèmes du client Tableau Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_troubleshoot.htm).

## Conditions préalables

Pour vider un client Bridge Linux, il faut :

- Exécuter le client Bridge Linux sur l’ordinateur ou l’image de conteneur.
- Avoir un accès en écriture au fichier de configuration JSON du client (`TabBridgeClientConfiguration.txt`, situé dans le dossier Configuration du client).
- Arrêter le conteneur ou le pod via votre environnement d’exécution de conteneur ou via l’orchestrateur (par exemple, `docker stop`, `podman stop` ou en supprimant ou en réduisant un pod Kubernetes).
- Définir un délai d’arrêt du conteneur (délai de grâce) plus long que le délai de vidage configuré. Il est recommandé de dépasser le délai de vidage de quelques minutes pour ne pas interrompre les actualisations. Si le délai de grâce est inférieur à `drainingTimeOutInSeconds`, l’environnement d’exécution force l’arrêt du conteneur avant la fin du vidage et toutes les actualisations en cours sont annulées.

## Vider le client

### Étape 1 : Activer le vidage et définir un délai d’expiration

1. Ouvrez le fichier de configuration du client Linux Bridge (`TabBridgeClientConfiguration.txt`) pour votre déploiement.
2. Ajoutez ou modifiez un objet `drainingSettings`.
    
    - Définissez `enableDraining` sur `true`.
    - Définissez `drainingTimeOutInSeconds` sur la durée maximale en secondes du vidage avant l’arrêt du client. Les valeurs autorisées vont de 60 à 14 400 (de 1 minute à 4 heures). Les valeurs inférieures à 60 secondes sont automatiquement ajustées à 60 secondes. Les valeurs supérieures à 14 400 secondes (4 heures) sont automatiquement ajustées à 14 400 secondes. Un avertissement est consigné en cas d’ajustement.
3. Enregistrez le fichier.
4. Redémarrez ou redéployez le client Bridge.

Exemple

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

Valeur par défaut lorsque la fonctionnalité n’est pas configurée :

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">Paramètre</th><th style="font-weight: bold;">Par défaut</th></tr><tr><td><code>enableDraining</code></td><td>false (vidage désactivé)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1&nbsp;800 (30&nbsp;minutes)</td></tr></tbody></table>

### Étape 2 : arrêter le client pour lancer le vidage

Le vidage démarre lorsque le processus Bridge reçoit un signal `SIGTERM` ou `SIGINT`. Les commandes comme `docker stop`, `podman stop` et la suppression d’un pod Kubernetes envoient `SIGTERM` automatiquement. Si vous exécutez Bridge directement sur un hôte plutôt que dans un conteneur, envoyez `SIGTERM` directement au processus Bridge pour déclencher le vidage.

**Remarque :** Les arrêts forcés (comme `docker kill`, `kill -9` ou la définition d’un délai de grâce de `0`) envoient un signal `SIGKILL`. Le signal `SIGKILL` ne peut pas être traité par l’application, ce qui permet d’éviter le vidage et d’annuler immédiatement les actualisations d’extrait en cours.

Les délais de grâce par défaut de l’orchestrateur sont réduits, vous devez donc les augmenter explicitement pour qu’ils dépassent votre `drainingTimeOutInSeconds`. Il est recommandé d’augmenter ce délai de quelques minutes pour permettre un arrêt propre une fois la dernière tâche terminée :

- **Docker** ou **Podman** : transmettez l’indicateur `--time <seconds>` (la valeur par défaut est de 10 secondes).
- **Kubernetes** : définissez `terminationGracePeriodSeconds` dans la spécification du pod (la valeur par défaut est de 30 secondes).

### Étape 3 : vérifier l’exécution du vidage

Pour vérifier que le vidage a été effectué correctement, utilisez l’une de ces méthodes :

- **Fichiers journaux du client** : vérifiez la présence de ces entrées dans la sortie du fichier journal `TabBridgeClientConfiguration.txt`  :
    
    - `enableDraining=true; beginning graceful drain` : confirme le démarrage du vidage. Si `enableDraining=false` s’affiche plutôt, le paramètre n’a pas été appliqué et Bridge a cessé de fonctionner immédiatement, sans vidage.
    - `BridgeDrainMetrics: outcome=natural` : Indique que chaque tâche s’est terminée avant le délai d’expiration et que le processus s’est arrêté normalement.
    - `BridgeDrainMetrics: outcome=wait_elapsed` : indique que le délai a expiré alors que des tâches étaient encore en cours. Les actualisations en cours à ce stade ne se sont pas terminées.
    
    Si la valeur que vous avez configurée pour `drainingTimeOutInSeconds` n’était pas dans la plage autorisée, recherchez également d’éventuels avertissements d’ajustement automatique du délai.
- **État de Bridge** : consultez la page Tâches ou Extraits Bridge dans Tableau Cloud pour vérifier que les tâches en cours se sont terminées avant l’arrêt du client. Les tâches interrompues par l’arrêt sont affichées comme échouées et peuvent être relancées manuellement.

Pour résoudre les problèmes de vidage, consultez [Résoudre les problèmes de vidage.](https://help.tableau.com/current/online/fr-ca/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues)