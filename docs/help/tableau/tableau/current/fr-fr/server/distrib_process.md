---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f44e033578e533d050912cd12179bec1c37a5b164c1e92eba526bad7a721646
title: Limites des processus serveur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/distrib_process.md
canonical_url: https://help.tableau.com/current/server/fr-fr/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5e1980b7f926470044a353b8cf8fc4be5c97d098ea808fa5d7d07d48356610b
description: Change server process instance limits using the service.max_procs configuration option.
---
[Passer au contenu principal](#main-content)

# Limites des processus serveur

Lorsque vous reconfigurez des processus pour Tableau Server, vous ne pouvez augmenter le nombre d’instance de processus que dans une quantité limitée. Par défaut, la limite est définie sur huit. Si votre ordinateur comporte suffisamment de mémoire RAM et de cœurs de processeur, et que vous souhaitez dépasser cette limite, vous pouvez la modifier à l’aide de l’option de configuration `service.max_procs`. Dans Tableau, il est recommandé que, pour chaque instance de processus, la machine exécutant le processus dispose d’au moins 1 Go de RAM et un cœur logique de processeur physique.

Pour modifier le nombre maximal de processus autorisés :

1. Entrez la commande suivante où `number` est le nombre maximal d’instances de processus à autoriser :
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    Par exemple :
    
    `tsm configuration set -k service.max_procs -v 10`
2. Ensuite, saisissez :
    
    `tsm pending-changes apply`
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server/fr-fr/cli_pending-changes.htm#pending-changes-apply).