---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9b6a8096c42ee974fac5834c0199dc2ef33e580466e0f44d28772d803e0a39b
title: "Étape 5 : Configurations facultatives du serveur"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/prep_conductor_config_server_optional.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/prep_conductor_config_server_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a86f93de5a351242b89afb156ff6eef661c6f385ae197cd9b273e87bf588391d
description: Configure optional Tableau Server settings for flow timeouts and suspended tasks.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Étape 5 : Configurations facultatives du serveur

Les options décrites dans cette rubrique ne sont pas obligatoires pour activer la publication de flux et la programmation de flux sur Tableau Server. Elles peuvent par contre servir à personnaliser votre environnement en fonction de vos besoins.

## Configurer le délai d’expiration pour les flux

Vous pouvez définir des limites de temps pour la durée d’exécution d’un flux afin que les tâches suivantes ne soient pas mises en attente suite au blocage de tâches. Les deux options de commande _tsm_ suivantes déterminent la durée d’exécution d’une tâche de flux avant l’annulation de la tâche d’arrière-plan de flux. Ces deux commandes déterminent ensemble la valeur totale du délai d’expiration pour les tâches de flux.

Utilisez `backgrounder.default_timeout.run_flow` pour définir le nombre de secondes avant qu’une tâche d’exécution de flux soit annulée.

Par exemple :

`tsm configuration set -k backgrounder.default_timeout.run_flow -v <new value>`

`tsm pending-changes apply`

(Valeur par défaut : 14400 secondes ou 4 heures)

La commande `backgrounder.extra_timeout_in_seconds` définit le nombre de secondes excédant le paramètre fixé dans `backgrounder.querylimit` avant qu’un travail d’arrière-plan soit annulé. Ce paramètre garantit qu’un travail bloqué ne retarde pas les travaux suivants. Le paramètre s’applique aux processus énumérés dans `backgrounder.timeout_tasks`.

Par exemple :

`tsm configuration set -k backgrounder.extra_timeout_in_seconds -v <value>`

(Valeur par défaut : 1800 secondes ou 30 minutes)

Vérifiez les ressources disponibles sur le serveur exécutant les flux. Il est recommandé d’utiliser un nœud dédié pour Tableau Prep Conductor.

## Définir le seuil pour les tâches de flux suspendues

Par défaut, une tâche de flux est suspendue après 5 échecs consécutifs. Pour modifier le seuil autorisé d’échecs consécutifs de tâches de flux avant leur suspension, utilisez la commande tsm configuration set suivante :

`tsm configuration set -k backgrounder.flow_failure_threshold_for_run_prevention -v <number>`

Cette commande définit le seuil autorisé de tentatives infructueuses pour les tâches de flux avant leur suspension. Ce paramètre s’applique au niveau du serveur.

### Qui peut le faire ?

Les administrateurs Tableau Server peuvent apporter des modifications aux configurations serveur.