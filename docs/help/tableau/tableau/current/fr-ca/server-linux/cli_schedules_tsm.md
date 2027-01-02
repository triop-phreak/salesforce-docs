---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b95be79ea15c99a9a97d4b0cda46bb05bc2ffa1822a1b5417211f82669185c24
title: tsm schedules
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/cli_schedules_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/cli_schedules_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 574c4844d973812bd283f8b22aab990d5abb9f6aa97217c90aa75cf6efc349ac
description: Reference for tsm schedules commands to manage scheduled tsm maintenance backup jobs.
---
[Passer au contenu principal](#main-content)

# tsm schedules

**Remarque :** ces commandes s’appliquent uniquement aux tâches de sauvegarde planifiées à l’aide de la commande tsm maintenance backup. Elles ne s’appliquent pas aux tâches exécutées par le gestionnaire des processus en arrière-plan (p. ex., actualisations d’extraits, flux, abonnements).

Vous pouvez utiliser les commandes `tsm schedules` pour gérer les tâches de sauvegarde programmées. Pour créer un travail de sauvegarde programmée, utilisez la commande `tsm maintenance backup`. Pour plus de détails, consultez [tsm maintenance backup](https://help.tableau.com/current/server-linux/fr-ca/cli_maintenance_tsm.htm#tsm). Pour plus de détails sur la gestion des sauvegardes programmées, consultez [Programmation et gestion des sauvegardes](https://help.tableau.com/current/server-linux/fr-ca/db_backup.htm#ScheduleBackups).

- [tsm schedules delete](#sched_delete)
- [tsm schedules list](#sched_list)
- [tsm schedules resume](#sched_resume)
- [tsm schedules suspend](#sched_suspend)
- [tsm schedules update](#sched_update)

## tsm schedules delete

Supprime la programmation spécifiée.

### Synopsis

`tsm schedules delete [-si <scheduleID> | -sn <scheduleName>] [global options]`

### Options

\-si,--schedule-id <scheduleID>

Requis si --schedule-name n’est pas utilisé.

ID de la programmation à supprimer.

\-sn,--schedule-nom <scheduleName>

Requis si --schedule-id n’est pas utilisé.

Nom de la programmation à supprimer.

## tsm schedules list

Liste des programmations sur le serveur.

### Synopsis

`tsm schedules list [--next-run | --schedule-id <scheduleID> | --schedule-name <scheduleName>] [global options]`

### Options

\-nr,--next-run

Facultatif.

Trie les programmations par leur heure de « prochaine exécution », du plus proche au plus lointain.

\-si,--schedule-id <scheduleID>

Facultatif.

ID de la programmation dont énumérer les détails.

\-sn,--schedule-nom <scheduleName>

Facultatif.

Trie les programmations par nom, dans l’ordre alphabétique.

## tsm schedules resume

Redémarre la programmation suspendue spécifiée.

### Synopsis

`tsm schedules resume [-si <scheduleID> | -sn <scheduleName>] [global options]`

### Options

\-si,--schedule-id <scheduleID>

Requis si --schedule-name n’est pas utilisé.

ID de la programmation à reprendre.

\-sn,--schedule-nom <scheduleName>

Requis si --schedule-id n’est pas utilisé.

Nom de la programmation à reprendre.

## tsm schedules suspend

Suspend la programmation spécifiée.

### Synopsis

`tsm schedules suspend [-si <scheduleID> | -sn <scheduleName>] [global options]`

### Options

\-si,--schedule-id <scheduleID>

Requis si --schedule-name n’est pas utilisé.

ID de la programmation à suspendre.

\-sn,--schedule-nom <scheduleName>

Requis si --schedule-id n’est pas utilisé.

Nom de la programmation à suspendre.

## tsm schedules update

Met à jour la programmation spécifiée.

### Synopsis

`tsm schedules update[-si <scheduleID> -st <time_to_run> -sr <recurrence_frequency> -sd <day-or-days>] [global options]`

### Options

\-si,--schedule-id <scheduleID>

Obligatoire.

ID de la programmation à mettre à jour.

\-sr,--schedule-recurrence <frequency>

Obligatoire.

Fréquence de récurrence de la programmation. Les options valides sont « quotidien », « hebdomadaire » ou « mensuel ».

\-st,--schedule-time <HH :MM>

Obligatoire.

L’heure d’exécution d’une programmation, au format 24 heures : HH :MM.

\-sd,--schedule-days <day\[,day\]>

Facultatif.

Jours d’exécution de la programmation. Pour les programmations hebdomadaires, utilisez 1-7 où 1 est le lundi, et 7 le dimanche. Pour les programmations mensuelles, utilisez 1-31. Si un jour n’existe pas pour un mois spécifique (30 février, par exemple), le dernier jour valide du mois est utilisé. Utilisez une virgule pour séparer plusieurs valeurs.

## Options globales

\-h, --help

Facultatif.

Affichez l’aide de la commande.

\-p, --password <password>

Requis, en même temps que `-u` ou `--username` si aucune session n’est active.

Spécifiez le mot de passe de l’utilisateur spécifié dans `-u` ou `--username`.

Si le mot de passe inclut des espaces ou des caractères spéciaux, mettez-le entre guillemets :

`--password 'my password'`

\-s, --serveur https://<hostname>:8850</hostname>

Facultatif.

Utilisez l’adresse spécifiée pour Tableau Services Manager. L’URL doit commencer par `https`, inclure le port 8850 et utiliser le nom de serveur, et non l’adresse IP. Par exemple, `https://<tsm_hostname>:8850`. Si aucun serveur n’est spécifié, `https://<localhost | dnsname>:8850` est présupposé.

\--trust-admin-controller-cert

Facultatif.

Utilisez cet indicateur pour approuver le certificat auto-signé sur le contrôleur TSM. Pour plus d’informations sur les connexions d’approbation de certificat et d’interface en ligne de commande, reportez-vous à la rubrique [Connexion des clients TSM](https://help.tableau.com/current/server-linux/fr-ca/tsm_overview.htm#Connecti).

\-u, --username <user>

Requis si aucune session n’est active, en même temps que `-p` ou `--password`.

Spécifiez un compte utilisateur. Si vous n’incluez pas cette option, la commande s’exécute à l’aide des informations d’identification avec lesquelles vous vous êtes connecté.